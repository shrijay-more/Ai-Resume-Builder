import "./Modern.css";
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

function ModernLinks({ links, stacked = false }) {
  if (!links.length) return null;

  return (
    <div className={`modern-links${stacked ? " modern-links-stacked" : ""}`}>
      {links.map(({ label, url }, index) => (
        <span key={label}>
          {!stacked && index > 0 && " | "}
          <a href={url} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        </span>
      ))}
    </div>
  );
}

function ModernSection({ title, children }) {
  return (
    <section className="modern-section">
      <h2 className="modern-section-heading">{title}</h2>
      {children}
    </section>
  );
}

function ModernEntry({
  title,
  organization,
  subtitle,
  dates,
  detail,
  description,
  links = [],
  credentialId,
}) {
  const hasHeader = title || organization || subtitle || dates || detail;

  return (
    <div className="modern-entry">
      {hasHeader && (
        <div className="modern-entry-header">
          <div className="modern-entry-info">
            {title && <h3>{title}</h3>}
            {organization && <p>{organization}</p>}
            {subtitle && (
              <p className="modern-entry-subtitle">{subtitle}</p>
            )}
          </div>

          {(dates || detail) && (
            <div className="modern-entry-meta">
              {dates && <p>{dates}</p>}
              {detail && <p>{detail}</p>}
            </div>
          )}
        </div>
      )}

      {credentialId && (
        <p className="modern-credential-id">
          Credential ID: {credentialId}
        </p>
      )}

      <ModernLinks links={links} />

      {description && (
        <p className="modern-entry-description">{description}</p>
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

  if (!visibleEntries.length) return null;

  return (
    <ModernSection title={title}>
      {visibleEntries.map((entry, index) => (
        <ModernEntry key={entry.id || index} {...entry} />
      ))}
    </ModernSection>
  );
}

const entryId = (entry) => entry.clientId || entry._id;

function Modern({ resume }) {
  const profile = resume?.profile || {};

  const fullName = [
    cleanText(profile.firstName),
    cleanText(profile.lastName),
  ]
    .filter(Boolean)
    .join(" ");

  const professionalTitle = cleanText(profile.professionalTitle);
  const summary = cleanText(profile.professionalSummary);

  const contactDetails = [
    cleanText(profile.email),
    cleanText(profile.phone),
    [cleanText(profile.city), cleanText(profile.country)]
      .filter(Boolean)
      .join(", "),
  ].filter(Boolean);

  const profileLinks = safeLinks([
    { label: "LinkedIn", url: profile.linkedinUrl },
    { label: "GitHub", url: profile.githubUrl },
    { label: "Portfolio", url: profile.portfolioUrl },
  ]);

  const skills = (resume?.skills || [])
    .map((skill) => ({
      id: entryId(skill),
      category: cleanText(skill.category),
      items: cleanList(skill.items),
    }))
    .filter((skill) => skill.items.length > 0);

  const isLanguage = (skill) =>
    /^(languages?|spoken languages?)$/i.test(skill.category);

  const isSoftSkill = (skill) =>
    /^soft skills?$/i.test(skill.category);

  const technicalSkills = skills.filter(
    (skill) => !isLanguage(skill) && !isSoftSkill(skill),
  );

  const languages = cleanList(
    skills.filter(isLanguage).flatMap((skill) => skill.items),
  );

  const softSkills = cleanList(
    skills.filter(isSoftSkill).flatMap((skill) => skill.items),
  );

  const workExperience = (resume?.workExperience || []).map((entry) => ({
    id: entryId(entry),
    title: cleanText(entry.jobTitle),
    organization: cleanText(entry.companyName),
    subtitle: cleanText(entry.employmentType),
    dates: dateRange(entry.startDate, entry.endDate, entry.currentlyWorking),
    detail: cleanText(entry.location),
    description: cleanText(entry.description),
  }));

  const education = (resume?.education || []).map((entry) => ({
    id: entryId(entry),
    title: cleanText(entry.degree),
    organization: cleanText(entry.institution),
    subtitle: cleanText(entry.fieldOfStudy),
    dates: dateRange(entry.startDate, entry.endDate, entry.currentlyStudying),
    detail: cleanText(entry.grade),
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
    <article className="modern-template" lang="en">
      <div className="modern-layout">
        <aside className="modern-sidebar">
          {profile.profilePicture && (
            <img
              className="modern-profile-picture"
              src={profile.profilePicture}
              alt="Profile"
            />
          )}

          {(contactDetails.length > 0 || profileLinks.length > 0) && (
            <ModernSection title="Contact">
              {contactDetails.map((item, index) => (
                <p className="modern-contact-item" key={index}>
                  {item}
                </p>
              ))}

              <ModernLinks links={profileLinks} stacked />
            </ModernSection>
          )}

          {technicalSkills.length > 0 && (
            <ModernSection title="Skills">
              {technicalSkills.map((skill, index) => (
                <div className="modern-skill-category" key={skill.id || index}>
                  {skill.category && <strong>{skill.category}</strong>}
                  <p>{skill.items.join(", ")}</p>
                </div>
              ))}
            </ModernSection>
          )}

          {languages.length > 0 && (
            <ModernSection title="Languages">
              {languages.map((language) => (
                <p className="modern-sidebar-item" key={language}>
                  {language}
                </p>
              ))}
            </ModernSection>
          )}

          {softSkills.length > 0 && (
            <ModernSection title="Soft Skills">
              {softSkills.map((skill) => (
                <p className="modern-sidebar-item" key={skill}>
                  {skill}
                </p>
              ))}
            </ModernSection>
          )}
        </aside>

        <div className="modern-main">
          <header className="modern-profile-header">
            <h1 className="modern-name">{fullName || "Your Name"}</h1>

            {professionalTitle && (
              <p className="modern-title">{professionalTitle}</p>
            )}
          </header>

          {summary && (
            <ModernSection title="Professional Summary">
              <p className="modern-summary-text">{summary}</p>
            </ModernSection>
          )}

          <EntrySection title="Work Experience" entries={workExperience} />
          <EntrySection title="Projects" entries={projects} />
          <EntrySection title="Education" entries={education} />
          <EntrySection title="Certifications" entries={certifications} />
          <EntrySection title="Achievements" entries={achievements} />
        </div>
      </div>
    </article>
  );
}

export default Modern;
