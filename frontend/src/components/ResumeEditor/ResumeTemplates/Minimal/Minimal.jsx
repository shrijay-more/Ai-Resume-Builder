import "./Minimal.css";
import formatResumeDate from "../../../../utils/formatResumeDate.js";
import getSafeUrl from "../../../../utils/getSafeUrl.js";

const cleanText = (value) =>
  typeof value === "string" ? value.trim() : "";

const cleanList = (items = []) =>
  [...new Set((items || []).map(cleanText).filter(Boolean))];

const dateRange = (start, end, ongoing = false) =>
  [
    formatResumeDate(start),
    ongoing ? "Present" : formatResumeDate(end),
  ]
    .filter(Boolean)
    .join(" – ");

const safeLinks = (links) =>
  links
    .map(({ label, url }) => ({ label, url: getSafeUrl(url) }))
    .filter(({ url }) => Boolean(url));

const entryId = (entry) => entry.clientId || entry._id;

function MinimalLinks({ links }) {
  if (links.length === 0) return null;

  return (
    <div className="minimal-links">
      {links.map(({ label, url }, index) => (
        <span key={label}>
          {index > 0 && " · "}

          <a href={url} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        </span>
      ))}
    </div>
  );
}

function MinimalSection({ title, children }) {
  return (
    <section className="minimal-section">
      <h2 className="minimal-section-heading">{title}</h2>
      {children}
    </section>
  );
}

function MinimalEntry({
  title,
  organization,
  subtitle,
  dates,
  detail,
  description,
  credentialId,
  links = [],
}) {
  const hasHeader = title || organization || subtitle || dates || detail;

  return (
    <div className="minimal-entry">
      {hasHeader && (
        <div className="minimal-entry-header">
          <div className="minimal-entry-info">
            {title && <h3>{title}</h3>}
            {organization && <p>{organization}</p>}
            {subtitle && (
              <p className="minimal-entry-subtitle">{subtitle}</p>
            )}
          </div>

          {(dates || detail) && (
            <div className="minimal-entry-meta">
              {dates && <p>{dates}</p>}
              {detail && <p>{detail}</p>}
            </div>
          )}
        </div>
      )}

      {credentialId && (
        <p className="minimal-credential-id">
          Credential ID: {credentialId}
        </p>
      )}

      <MinimalLinks links={links} />

      {description && (
        <p className="minimal-entry-description">{description}</p>
      )}
    </div>
  );
}

function EntrySection({ title, entries }) {
  const visibleEntries = entries.filter(
    (entry) =>
      entry.title ||
      entry.organization ||
      entry.subtitle ||
      (entry.dates && entry.dates !== "Present") ||
      entry.detail ||
      entry.description ||
      entry.credentialId ||
      entry.links?.length,
  );

  if (visibleEntries.length === 0) return null;

  return (
    <MinimalSection title={title}>
      {visibleEntries.map((entry, index) => (
        <MinimalEntry key={entry.id || index} {...entry} />
      ))}
    </MinimalSection>
  );
}

function Minimal({ resume }) {
  const profile = resume?.profile || {};

  const fullName = [
    cleanText(profile.firstName),
    cleanText(profile.lastName),
  ]
    .filter(Boolean)
    .join(" ");

  const professionalTitle = cleanText(profile.professionalTitle);
  const summary = cleanText(profile.professionalSummary);

  const location = [
    cleanText(profile.city),
    cleanText(profile.country),
  ]
    .filter(Boolean)
    .join(", ");

  const contactDetails = [
    location,
    cleanText(profile.phone),
    cleanText(profile.email),
  ]
    .filter(Boolean)
    .join(" · ");

  const profileLinks = safeLinks([
    { label: "LinkedIn", url: profile.linkedinUrl },
    { label: "GitHub", url: profile.githubUrl },
    { label: "Portfolio", url: profile.portfolioUrl },
  ]);

  const workExperience = (resume?.workExperience || []).map((entry) => ({
    id: entryId(entry),
    title: cleanText(entry.jobTitle),
    organization: cleanText(entry.companyName),
    subtitle: cleanText(entry.employmentType),
    dates: dateRange(
      entry.startDate,
      entry.endDate,
      entry.currentlyWorking,
    ),
    detail: cleanText(entry.location),
    description: cleanText(entry.description),
  }));

  const projects = (resume?.projects || []).map((project) => ({
    id: entryId(project),
    title: cleanText(project.projectName),
    subtitle: cleanList(project.technologies).join(", "),
    dates: dateRange(project.startDate, project.endDate),
    description: cleanText(project.description),
    links: safeLinks([
      { label: "GitHub", url: project.githubUrl },
      { label: "Live Demo", url: project.liveProjectUrl },
    ]),
  }));

  const education = (resume?.education || []).map((entry) => ({
    id: entryId(entry),
    title: cleanText(entry.degree),
    organization: cleanText(entry.institution),
    subtitle: cleanText(entry.fieldOfStudy),
    dates: dateRange(
      entry.startDate,
      entry.endDate,
      entry.currentlyStudying,
    ),
    detail: cleanText(entry.grade),
    description: cleanText(entry.description),
  }));

  const skills = (resume?.skills || [])
    .map((skill) => ({
      id: entryId(skill),
      category: cleanText(skill.category),
      items: cleanList(skill.items),
    }))
    .filter((skill) => skill.items.length > 0);

  const certifications = (resume?.certifications || []).map((entry) => {
    const issueDate = formatResumeDate(entry.issueDate);
    const expirationDate = formatResumeDate(entry.expirationDate);

    return {
      id: entryId(entry),
      title: cleanText(entry.certificationName),
      organization: cleanText(entry.issuingOrganization),
      dates: issueDate
        ? [issueDate, expirationDate].filter(Boolean).join(" – ")
        : expirationDate
          ? `Expires ${expirationDate}`
          : "",
      credentialId: cleanText(entry.credentialId),
      links: safeLinks([
        { label: "View Credential", url: entry.credentialUrl },
      ]),
    };
  });

  const achievements = (resume?.achievements || []).map((entry) => ({
    id: entryId(entry),
    title: cleanText(entry.title),
    dates: formatResumeDate(entry.date),
    description: cleanText(entry.description),
  }));

  return (
    <article className="minimal-template" lang="en">
      <header className="minimal-profile-header">
        <div className="minimal-profile-info">
          <h1 className="minimal-name">{fullName || "Your Name"}</h1>

          {professionalTitle && (
            <p className="minimal-title">{professionalTitle}</p>
          )}

          {contactDetails && (
            <p className="minimal-contact">{contactDetails}</p>
          )}

          <MinimalLinks links={profileLinks} />
        </div>

        {profile.profilePicture && (
          <img
            src={profile.profilePicture}
            alt="Profile"
            className="minimal-profile-picture"
          />
        )}
      </header>

      {summary && (
        <MinimalSection title="Professional Summary">
          <p className="minimal-summary-text">{summary}</p>
        </MinimalSection>
      )}

      <EntrySection title="Work Experience" entries={workExperience} />
      <EntrySection title="Projects" entries={projects} />
      <EntrySection title="Education" entries={education} />

      {skills.length > 0 && (
        <MinimalSection title="Skills">
          <div className="minimal-skills-list">
            {skills.map((skill, index) => (
              <p className="minimal-skill-category" key={skill.id || index}>
                {skill.category && <strong>{skill.category}: </strong>}
                {skill.items.join(", ")}
              </p>
            ))}
          </div>
        </MinimalSection>
      )}

      <EntrySection title="Certifications" entries={certifications} />
      <EntrySection title="Achievements" entries={achievements} />
    </article>
  );
}

export default Minimal;
