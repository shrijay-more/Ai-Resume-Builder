import Resume from "../models/Resume.js";
import mongoose from "mongoose";
import cloudinary from "../config/cloudinary.js";
import { Readable } from "stream";
import {
  SUPPORTED_TEMPLATES,
  DEFAULT_TEMPLATE,
} from "../constants/resumeTemplates.js";
import {
  allowedFields,
  allowedProfileFields,
  arraySectionFields,
  resumeLimits,
} from "../constants/Fields.js";
import isValidUrl from "../utils/isValidUrl.js";

const getEntryFieldMaxLength = (field) => {
  if (field === "description") {
    return resumeLimits.entryFields.description;
  }

  if (field === "date" || field.endsWith("Date")) {
    return resumeLimits.entryFields.date;
  }

  if (field.endsWith("Url")) {
    return resumeLimits.entryFields.url;
  }

  return resumeLimits.entryFields.defaultString;
};

export const createResume = async (req, res) => {
  try {
    const { selectedTemplate = DEFAULT_TEMPLATE } = req.body ?? {};

    // Validate the selected template
    if (!SUPPORTED_TEMPLATES.includes(selectedTemplate)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume template",
      });
    }

    // Get the user's name from the authenticated account
    const nameParts = req.user.fullName.trim().split(/\s+/);

    const firstName = nameParts.shift();
    const lastName = nameParts.join(" ");

    const resume = await Resume.create({
      userId: req.user._id,
      selectedTemplate,
      profile: {
        firstName,
        lastName,
        email: req.user.email,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Resume created successfully",
      resume,
    });
  } catch (error) {
    console.error("Resume creation error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create resume",
    });
  }
};
export const getUserResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({
      userId: req.user._id,
    }).sort({ updatedAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Resumes fetched successfully",
      count: resumes.length,
      resumes,
    });
  } catch (error) {
    console.error("Get Resumes error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch resumes",
    });
  }
};

export const getResumeById = async (req, res) => {
  try {
    const { id } = req.params;

    // validate mongodbid
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }
    const resume = await Resume.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Resume fetched successfully",
      resume,
    });
  } catch (error) {
    console.error("Get Resume Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch resume",
    });
  }
};

// Update a resume
export const updateResume = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

    if (
      !updates ||
      typeof updates !== "object" ||
      Array.isArray(updates) ||
      Object.keys(updates).length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide information to update",
      });
    }

    const resume = await Resume.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    const invalidFields = Object.keys(updates).filter(
      (field) => !allowedFields.includes(field),
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid fields: ${invalidFields.join(", ")}`,
      });
    }

    if (updates.title !== undefined) {
      if (typeof updates.title !== "string" || !updates.title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Resume title must be a non-empty string",
        });
      }
      const trimmedTitle = updates.title.trim();
      if (trimmedTitle.length > resumeLimits.title) {
        return res.status(400).json({
          success: false,
          message: `Resume title must not exceed ${resumeLimits.title} characters`,
        });
      }
      resume.title = trimmedTitle;
    }

    if (updates.selectedTemplate !== undefined) {
      if (!SUPPORTED_TEMPLATES.includes(updates.selectedTemplate)) {
        return res.status(400).json({
          success: false,
          message: "Invalid resume template",
        });
      }
      resume.selectedTemplate = updates.selectedTemplate;
    }

    if (updates.profile !== undefined) {
      if (
        !updates.profile ||
        typeof updates.profile !== "object" ||
        Array.isArray(updates.profile)
      ) {
        return res.status(400).json({
          success: false,
          message: "Profile must be an object",
        });
      }

      const invalidProfileFields = Object.keys(updates.profile).filter(
        (field) => !allowedProfileFields.includes(field),
      );

      if (invalidProfileFields.length > 0) {
        return res.status(400).json({
          success: false,
          message: `Invalid profile fields: ${invalidProfileFields.join(", ")}`,
        });
      }

      for (const [field, value] of Object.entries(updates.profile)) {
        if (typeof value !== "string") {
          return res.status(400).json({
            success: false,
            message: `${field} must be a string`,
          });
        }
        const maxLength = resumeLimits.profile[field];
        if (value.length > maxLength) {
          return res.status(400).json({
            success: false,
            message: `${field} must not exceed ${maxLength} characters`,
          });
        }
        if (field.endsWith("Url") && !isValidUrl(value)) {
          return res.status(400).json({
            success: false,
            message: `${field} must be a valid HTTP or HTTPS URL without embedded credentials`,
          });
        }
      }

      resume.profile = resume.profile || {};
      Object.assign(resume.profile, updates.profile);
    }

    const arraySections = Object.keys(arraySectionFields);

    for (const section of arraySections) {
      if (updates[section] !== undefined) {
        if (!Array.isArray(updates[section])) {
          return res.status(400).json({
            success: false,
            message: `${section} must be an array`,
          });
        }
        const maxEntries = resumeLimits.sectionEntries[section];
        if (updates[section].length > maxEntries) {
          return res.status(400).json({
            success: false,
            message: `${section} must not contain more than ${maxEntries} entries`,
          });
        }
        const seenIds = new Set();
        const existingIds = new Set(
          resume[section].map((entry) => entry._id.toString()),
        );

        for (const [index, entry] of updates[section].entries()) {
          if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
            return res.status(400).json({
              success: false,
              message: `${section} entry ${index + 1} must be an object`,
            });
          }

          if (entry._id !== undefined) {
            if (
              typeof entry._id !== "string" ||
              !mongoose.isObjectIdOrHexString(entry._id)
            ) {
              return res.status(400).json({
                success: false,
                message: `Invalid ID in ${section} entry ${index + 1}`,
              });
            }

            const entryId = entry._id.toLowerCase();
            if (!existingIds.has(entryId)) {
              return res.status(400).json({
                success: false,
                message: `Unknown ID in ${section} entry ${index + 1}`,
              });
            }

            if (seenIds.has(entryId)) {
              return res.status(400).json({
                success: false,
                message: `Duplicate ID in ${section} entry ${index + 1}`,
              });
            }
            seenIds.add(entryId);
          }

          const allowedEntryFields = arraySectionFields[section];
          const invalidEntryFields = Object.keys(entry).filter(
            (field) =>
              field !== "_id" && !Object.hasOwn(allowedEntryFields, field),
          );

          if (invalidEntryFields.length > 0) {
            return res.status(400).json({
              success: false,
              message: `Invalid fields in ${section} entry ${index + 1}: ${invalidEntryFields.join(", ")}`,
            });
          }

          for (const [field, value] of Object.entries(entry)) {
            if (field === "_id") {
              continue;
            }

            const expectedType = allowedEntryFields[field];
            const isValid =
              expectedType === "stringArray"
                ? Array.isArray(value) &&
                  value.every((item) => typeof item === "string")
                : typeof value === expectedType;

            if (!isValid) {
              return res.status(400).json({
                success: false,
                message: `${field} in ${section} entry ${index + 1} must be ${
                  expectedType === "stringArray"
                    ? "an array of strings"
                    : `a ${expectedType}`
                }`,
              });
            }
            if (expectedType === "string") {
              const maxLength = getEntryFieldMaxLength(field);
              if (value.length > maxLength) {
                return res.status(400).json({
                  success: false,
                  message: `${field} in ${section} entry ${index + 1} must not exceed ${maxLength} characters`,
                });
              }
              if (field.endsWith("Url") && !isValidUrl(value)) {
                return res.status(400).json({
                  success: false,
                  message: `${field} in ${section} entry ${index + 1} must be a valid HTTP or HTTPS URL without embedded credentials`,
                });
              }
            }
            if (expectedType === "stringArray") {
              const maxItems = resumeLimits.entryFields.stringArrayItems;
              const maxItemLength =
                resumeLimits.entryFields.stringArrayItemLength;

              if (value.length > maxItems) {
                return res.status(400).json({
                  success: false,
                  message: `${field} in ${section} entry ${index + 1} must not contain more than ${maxItems} items`,
                });
              }

              const oversizedItemIndex = value.findIndex(
                (item) => item.length > maxItemLength,
              );

              if (oversizedItemIndex !== -1) {
                return res.status(400).json({
                  success: false,
                  message: `Item ${oversizedItemIndex + 1} in ${field} of ${section} entry ${index + 1} must not exceed ${maxItemLength} characters`,
                });
              }
            }
          }
        }
        resume[section] = updates[section];
      }
    }
    await resume.save();
    return res.status(200).json({
      success: true,
      message: "Resume updated successfully",
      resume,
    });
  } catch (error) {
    console.error("Update Resume Error:", error.message);
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    return res.status(500).json({
      success: false,
      message: "Failed to update resume",
    });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

    const resume = await Resume.findOneAndDelete({
      _id: id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Delete associated profile picture from Cloudinary
    const publicId = resume.profile?.profilePicturePublicId;

    if (publicId) {
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (error) {
        console.error("Profile picture cleanup error:", error.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Resume deleted successfully",
    });
  } catch (error) {
    console.error("Delete Resume Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete resume",
    });
  }
};

// Upload or replace profile picture
export const uploadProfilePicture = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate resume ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

    // Check whether an image was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a profile picture",
      });
    }

    // Allow only JPEG, PNG and WebP
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: "Only JPEG, PNG and WebP images are allowed",
      });
    }

    // Find resume belonging to the logged-in user
    const resume = await Resume.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Store the old Cloudinary public ID
    const oldPublicId = resume.profile?.profilePicturePublicId;

    // Upload image to Cloudinary
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "ai-resume-builder/profile-pictures",
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        },
      );

      Readable.from(req.file.buffer).pipe(uploadStream);
    });

    // Save new image information in MongoDB
    try {
      resume.profile.profilePicture = uploadResult.secure_url;
      resume.profile.profilePicturePublicId = uploadResult.public_id;

      await resume.save();
    } catch (error) {
      // Remove the newly uploaded image if database save fails
      try {
        await cloudinary.uploader.destroy(uploadResult.public_id);
      } catch (cleanupError) {
        console.error(
          "New profile picture cleanup error:",
          cleanupError.message,
        );
      }

      throw error;
    }

    // Delete previous image after successful database update
    if (oldPublicId) {
      try {
        await cloudinary.uploader.destroy(oldPublicId);
      } catch (error) {
        console.error("Old profile picture deletion error:", error.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Profile picture uploaded successfully",
      profilePicture: resume.profile.profilePicture,
    });
  } catch (error) {
    console.error("Profile Picture Upload Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to upload profile picture",
    });
  }
};

// Remove profile picture
export const removeProfilePicture = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate resume ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

    // Find resume belonging to the logged-in user
    const resume = await Resume.findOne({
      _id: id,
      userId: req.user._id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    const publicId = resume.profile?.profilePicturePublicId;

    if (!publicId) {
      return res.status(404).json({
        success: false,
        message: "No profile picture found",
      });
    }

    // Delete image from Cloudinary
    resume.profile.profilePicture = null;
    resume.profile.profilePicturePublicId = null;

    await resume.save();

    try {
      const result = await cloudinary.uploader.destroy(publicId, {
        invalidate: true,
      });

      if (result.result !== "ok" && result.result !== "not found") {
        console.error("Profile picture cleanup failed:", publicId, result);
      }
    } catch (error) {
      console.error("Profile picture cleanup error:", publicId, error.message);
    }

    return res.status(200).json({
      success: true,
      message: "Profile picture removed successfully",
    });
  } catch (error) {
    console.error("Remove Profile Picture Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to remove profile picture",
    });
  }
};
