import Resume from "../models/Resume.js";
import mongoose from "mongoose";
import cloudinary from "../config/cloudinary.js";
import { Readable } from "stream";
import {
  SUPPORTED_TEMPLATES,
  DEFAULT_TEMPLATE,
} from "../constants/resumeTemplates.js";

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

    // Validate resume ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

    // Validate request body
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

    // Allowed fields
    const allowedFields = [
      "title",
      "selectedTemplate",
      "profile",
      "education",
      "workExperience",
      "projects",
      "skills",
      "certifications",
      "achievements",
    ];

    // Reject unsupported fields
    const invalidFields = Object.keys(updates).filter(
      (field) => !allowedFields.includes(field),
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid fields: ${invalidFields.join(", ")}`,
      });
    }

    // Update resume title
    if (updates.title !== undefined) {
      if (typeof updates.title !== "string" || !updates.title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Resume title must be a non-empty string",
        });
      }

      resume.title = updates.title.trim();
    }

    // Only one template is currently supported
    if (updates.selectedTemplate !== undefined) {
      if (!SUPPORTED_TEMPLATES.includes(updates.selectedTemplate)) {
        return res.status(400).json({
          success: false,
          message: "Invalid resume template",
        });
      }

      resume.selectedTemplate = updates.selectedTemplate;
    }

    // Update Profile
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

      const allowedProfileFields = [
        "firstName",
        "lastName",
        "professionalTitle",
        "email",
        "phone",
        "city",
        "country",
        "linkedinUrl",
        "githubUrl",
        "portfolioUrl",
        "professionalSummary",
      ];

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
        if (value !== null && typeof value !== "string") {
          return res.status(400).json({
            success: false,
            message: `${field} must be a string`,
          });
        }
      }

      resume.profile = resume.profile || {};

      Object.assign(resume.profile, updates.profile);
    }

    // Update array-based sections
    const arraySections = [
      "education",
      "workExperience",
      "projects",
      "certifications",
      "achievements",
    ];

    for (const section of arraySections) {
      if (updates[section] !== undefined) {
        if (!Array.isArray(updates[section])) {
          return res.status(400).json({
            success: false,
            message: `${section} must be an array`,
          });
        }

        resume[section] = updates[section];
      }
    }

    // Update Skills
    if (updates.skills !== undefined) {
      if (!Array.isArray(updates.skills)) {
        return res.status(400).json({
          success: false,
          message: "Skills must be an array",
        });
      }

      const validatedSkills = [];
      for (const [index, skill] of updates.skills.entries()) {
        if (!skill || typeof skill !== "object" || Array.isArray(skill)) {
          return res.status(400).json({
            success: false,
            message: `Skill category ${index + 1} must be an object`,
          });
        }

        if (typeof skill.category !== "string" || !skill.category.trim()) {
          return res.status(400).json({
            success: false,
            message: `Category name is required for skill category ${index + 1}`,
          });
        }

        if (
          !Array.isArray(skill.items) ||
          !skill.items.every((item) => typeof item === "string")
        ) {
          return res.status(400).json({
            success: false,
            message: `Items in skill category ${index + 1} must be an array of strings`,
          });
        }

        const cleanedItems = skill.items
          .map((item) => item.trim())
          .filter(Boolean);

        if (cleanedItems.length === 0) {
          return res.status(400).json({
            success: false,
            message: `Add at least one skill to ${skill.category.trim()}`,
          });
        }

        validatedSkills.push({
          ...(skill._id !== undefined && { _id: skill._id }),
          category: skill.category.trim(),
          items: [...new Set(cleanedItems)],
        });
      }

      resume.skills = validatedSkills;
    }

    // Save updated resume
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
    const result = await cloudinary.uploader.destroy(publicId);

    if (result.result !== "ok") {
      return res.status(500).json({
        success: false,
        message: "Failed to delete profile picture from Cloudinary",
      });
    }

    // Clear image information from MongoDB
    resume.profile.profilePicture = null;
    resume.profile.profilePicturePublicId = null;

    await resume.save();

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
