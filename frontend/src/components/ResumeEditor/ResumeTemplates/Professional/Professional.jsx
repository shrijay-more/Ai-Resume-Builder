import "./Professional.css";
import formatResumeDate from "../../../../utils/formatResumeDate.js";
import getSafeUrl from "../../../../utils/getSafeUrl.js";

function Professional({ resume }) {
  // Profile Section
  const profile = resume?.profile || {};
  const fullName = [profile.firstName, profile.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();
  const contactDetails = [profile.email, profile.phone]
    .filter(Boolean)
    .join(" | ");
  const location = [profile.city, profile.country].filter(Boolean).join(", ");
  const hasProfilePicture = Boolean(profile.profilePicture);

  const professionalLinks = [
    {
      label: "LinkedIn",
      url: getSafeUrl(profile.linkedinUrl),
    },
    {
      label: "GitHub",
      url: getSafeUrl(profile.githubUrl),
    },
    {
      label: "Portfolio",
      url: getSafeUrl(profile.portfolioUrl),
    },
  ].filter((link) => Boolean(link.url));

  // Education Section
  const visibleEducation = (resume?.education || []).filter(
    (entry) =>
      entry.degree?.trim() ||
      entry.institution?.trim() ||
      entry.fieldOfStudy?.trim() ||
      entry.startDate ||
      entry.endDate ||
      entry.grade?.trim() ||
      entry.description?.trim(),
  );

  // WorkExp Section
  const visibleWorkExperience = (resume?.workExperience || []).filter(
    (entry) =>
      entry.jobTitle?.trim() ||
      entry.companyName?.trim() ||
      entry.employmentType?.trim() ||
      entry.location?.trim() ||
      entry.startDate ||
      entry.endDate ||
      entry.description?.trim(),
  );

  // Projects Section
  const visibleProjects = (resume.projects || []).filter(
    (project) =>
      project.projectName?.trim() ||
      project.description?.trim() ||
      project.technologies?.some((technology) => technology.trim()) ||
      getSafeUrl(project.githubUrl) ||
      getSafeUrl(project.liveProjectUrl) ||
      formatResumeDate(project.startDate) ||
      formatResumeDate(project.endDate),
  );

  const visibleSkills = (resume.skills || [])
    .map((skill) => ({
      ...skill,
      category: skill.category?.trim() || "",
      items: [
        ...new Set(
          (skill.items || []).map((item) => item.trim()).filter(Boolean),
        ),
      ],
    }))
    .filter((skill) => skill.category && skill.items.length > 0);

  const visibleCertifications = (resume.certifications || []).filter(
    (certification) =>
      certification.certificationName?.trim() ||
      certification.issuingOrganization?.trim() ||
      formatResumeDate(certification.issueDate) ||
      formatResumeDate(certification.expirationDate) ||
      certification.credentialId?.trim() ||
      getSafeUrl(certification.credentialUrl),
  );

  const visibleAchievements = (resume.achievements || []).filter(
    (achievement) =>
      achievement.title?.trim() ||
      achievement.description?.trim() ||
      formatResumeDate(achievement.date),
  );

  const professionalSummary = profile.professionalSummary?.trim() || "";
  return (
    <article className="professional-template" lang="en">
      {/* Personal Details */}
      <header
        className={`professional-profile-header ${
          hasProfilePicture ? "professional-profile-with-picture" : ""
        }`}
      >
        <div className="professional-profile-info">
          <h1 className="professional-name">{fullName || "Your Name"}</h1>

          {profile.professionalTitle?.trim() && (
            <p className="professional-title">{profile.professionalTitle}</p>
          )}

          {contactDetails && (
            <p className="professional-contact">{contactDetails}</p>
          )}

          {location && <p className="professional-location">{location}</p>}

          {professionalLinks.length > 0 && (
            <div className="professional-links">
              {professionalLinks.map((link, index) => (
                <span key={link.label}>
                  {index > 0 && " | "}

                  <a href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </span>
              ))}
            </div>
          )}
        </div>

        {hasProfilePicture && (
          <img
            src={profile.profilePicture}
            alt="Profile"
            className="professional-profile-picture"
          />
        )}
      </header>

      {/* Professional Summary */}
      {professionalSummary && (
        <p className="professional-summary-text">{professionalSummary}</p>
      )}
      {/* Education */}
      {visibleEducation.length > 0 && (
        <section className="professional-section">
          <h2 className="professional-section-heading">Education</h2>

          {visibleEducation.map((entry) => {
            const startDate = formatResumeDate(entry.startDate);

            const endDate = entry.currentlyStudying
              ? "Present"
              : formatResumeDate(entry.endDate);

            const dateRange = [startDate, endDate].filter(Boolean).join(" – ");

            return (
              <div
                className="professional-entry"
                key={entry._id || entry.clientId}
              >
                <div className="professional-entry-header">
                  <div className="professional-entry-info">
                    {entry.degree?.trim() && <h3>{entry.degree}</h3>}

                    {entry.institution?.trim() && <p>{entry.institution}</p>}

                    {entry.fieldOfStudy?.trim() && (
                      <p className="professional-entry-subtitle">
                        {entry.fieldOfStudy}
                      </p>
                    )}
                  </div>

                  <div className="professional-entry-meta">
                    {dateRange && <p>{dateRange}</p>}

                    {entry.grade?.trim() && <p>{entry.grade}</p>}
                  </div>
                </div>

                {entry.description?.trim() && (
                  <p className="professional-entry-description">
                    {entry.description.trim()}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Work Experience */}
      {visibleWorkExperience.length > 0 && (
        <section className="professional-section">
          <h2 className="professional-section-heading">Work Experience</h2>

          {visibleWorkExperience.map((entry) => {
            const startDate = formatResumeDate(entry.startDate);

            const endDate = entry.currentlyWorking
              ? "Present"
              : formatResumeDate(entry.endDate);

            const dateRange = [startDate, endDate].filter(Boolean).join(" – ");

            return (
              <div
                className="professional-entry"
                key={entry._id || entry.clientId}
              >
                <div className="professional-entry-header">
                  <div className="professional-entry-info">
                    {entry.jobTitle?.trim() && <h3>{entry.jobTitle}</h3>}

                    {entry.companyName?.trim() && <p>{entry.companyName}</p>}

                    {entry.employmentType?.trim() && (
                      <p className="professional-entry-subtitle">
                        {entry.employmentType}
                      </p>
                    )}
                  </div>

                  <div className="professional-entry-meta">
                    {dateRange && <p>{dateRange}</p>}

                    {entry.location?.trim() && <p>{entry.location}</p>}
                  </div>
                </div>

                {entry.description?.trim() && (
                  <p className="professional-entry-description">
                    {entry.description.trim()}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Projects */}
      {visibleProjects.length > 0 && (
        <section className="professional-section">
          <h2 className="professional-section-heading">Projects</h2>

          {visibleProjects.map((project) => {
            const startDate = formatResumeDate(project.startDate);
            const endDate = formatResumeDate(project.endDate);

            const dateRange = [startDate, endDate].filter(Boolean).join(" – ");

            const technologies = (project.technologies || [])
              .map((technology) => technology.trim())
              .filter(Boolean)
              .join(", ");

            const projectLinks = [
              {
                label: "GitHub",
                url: getSafeUrl(project.githubUrl),
              },
              {
                label: "Live Demo",
                url: getSafeUrl(project.liveProjectUrl),
              },
            ].filter((link) => link.url);

            return (
              <div
                className="professional-entry"
                key={project._id || project.clientId}
              >
                <div className="professional-entry-header">
                  <div className="professional-entry-info">
                    {project.projectName?.trim() && (
                      <h3>{project.projectName}</h3>
                    )}

                    {technologies && (
                      <p className="professional-entry-subtitle">
                        {technologies}
                      </p>
                    )}
                  </div>

                  {dateRange && (
                    <div className="professional-entry-meta">
                      <p>{dateRange}</p>
                    </div>
                  )}
                </div>

                {projectLinks.length > 0 && (
                  <div className="professional-project-links">
                    {projectLinks.map((link, index) => (
                      <span key={link.label}>
                        {index > 0 && " | "}

                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </div>
                )}

                {project.description?.trim() && (
                  <p className="professional-entry-description">
                    {project.description}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Skills */}
      {visibleSkills.length > 0 && (
        <section className="professional-section">
          <h2 className="professional-section-heading">Skills</h2>

          <div className="professional-skills-list">
            {visibleSkills.map((skill) => (
              <p
                className="professional-skill-category"
                key={skill._id || skill.clientId}
              >
                <strong>{skill.category}:</strong> {skill.items.join(", ")}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {visibleCertifications.length > 0 && (
        <section className="professional-section">
          <h2 className="professional-section-heading">Certifications</h2>

          {visibleCertifications.map((certification) => {
            const issueDate = formatResumeDate(certification.issueDate);

            const expirationDate = formatResumeDate(
              certification.expirationDate,
            );

            const dateRange = issueDate
              ? [issueDate, expirationDate].filter(Boolean).join(" – ")
              : expirationDate
                ? `Expires ${expirationDate}`
                : "";

            const credentialUrl = getSafeUrl(certification.credentialUrl);

            return (
              <div
                className="professional-entry"
                key={certification._id || certification.clientId}
              >
                <div className="professional-entry-header">
                  <div className="professional-entry-info">
                    {certification.certificationName?.trim() && (
                      <h3>{certification.certificationName.trim()}</h3>
                    )}

                    {certification.issuingOrganization?.trim() && (
                      <p>{certification.issuingOrganization.trim()}</p>
                    )}
                  </div>

                  {dateRange && (
                    <div className="professional-entry-meta">
                      <p>{dateRange}</p>
                    </div>
                  )}
                </div>

                {certification.credentialId?.trim() && (
                  <p className="professional-credential-id">
                    Credential ID: {certification.credentialId.trim()}
                  </p>
                )}

                {credentialUrl && (
                  <div className="professional-credential-link">
                    <a
                      href={credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Credential
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Achievements */}
      {visibleAchievements.length > 0 && (
        <section className="professional-section">
          <h2 className="professional-section-heading">Achievements</h2>

          {visibleAchievements.map((achievement) => {
            const achievementDate = formatResumeDate(achievement.date);

            return (
              <div
                className="professional-entry"
                key={achievement._id || achievement.clientId}
              >
                <div className="professional-entry-header">
                  <div className="professional-entry-info">
                    {achievement.title?.trim() && (
                      <h3>{achievement.title.trim()}</h3>
                    )}
                  </div>

                  {achievementDate && (
                    <div className="professional-entry-meta">
                      <p>{achievementDate}</p>
                    </div>
                  )}
                </div>

                {achievement.description?.trim() && (
                  <p className="professional-entry-description">
                    {achievement.description.trim()}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}
    </article>
  );
}

export default Professional;
