import "./Professional.css";
import formatResumeDate from "../../../../utils/formatResumeDate.js";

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
      url: profile.linkedinUrl,
    },
    {
      label: "GitHub",
      url: profile.githubUrl,
    },
    {
      label: "Portfolio",
      url: profile.portfolioUrl,
    },
  ].filter((link) => link.url?.trim());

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

  return (
    <article className="professional-template">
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

      {/* Skills */}

      {/* Certifications */}

      {/* Achievements */}
    </article>
  );
}

export default Professional;
