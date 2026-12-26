import mongoose from "mongoose";
import {
  SUPPORTED_TEMPLATES,
  DEFAULT_TEMPLATE,
} from "../constants/resumeTemplates.js";

// Education Schema
const educationSchema = new mongoose.Schema({
  degree: {
    type: String,
    default: "",
    trim: true,
  },
  institution: {
    type: String,
    default: "",
    trim: true,
  },
  fieldOfStudy: {
    type: String,
    trim: true,
  },
  startDate: {
    type: String,
    default: "",
  },
  endDate: String,
  currentlyStudying: {
    type: Boolean,
    default: false,
  },
  grade: String,
  description: String,
});

// Work Experience Schema
const workExperienceSchema = new mongoose.Schema({
  jobTitle: {
    type: String,
    default: "",
    trim: true,
  },
  companyName: {
    type: String,
    default: "",
    trim: true,
  },
  employmentType: String,
  location: String,
  startDate: {
    type: String,
    default: "",
  },
  endDate: String,
  currentlyWorking: {
    type: Boolean,
    default: false,
  },
  description: String,
});

// Project Schema
const projectSchema = new mongoose.Schema({
  projectName: {
    type: String,
    default: "",
    trim: true,
  },
  description: {
    type: String,
    default: "",
    trim: true,
  },
  technologies: {
    type: [String],
    default: [],
  },
  githubUrl: String,
  liveProjectUrl: String,
  startDate: String,
  endDate: String,
});

// Certification Schema
const certificationSchema = new mongoose.Schema({
  certificationName: {
    type: String,
    default: "",
    trim: true,
  },
  issuingOrganization: {
    type: String,
    default: "",
    trim: true,
  },
  issueDate: String,
  expirationDate: String,
  credentialId: String,
  credentialUrl: String,
});

// Achievement Schema
const achievementSchema = new mongoose.Schema({
  title: {
    type: String,
    default:"",
    trim: true,
  },
  description: String,
  date: String,
});

// Skills Schema
const skillCategorySchema = new mongoose.Schema({
  category: {
    type: String,
    default: "",
    trim: true,
  },

  items: {
    type: [String],
    default: [],
  },
});

// Main Resume Schema
const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      default: "Untitled Resume",
      trim: true,
    },
    selectedTemplate: {
      type: String,
      enum: SUPPORTED_TEMPLATES,
      default: DEFAULT_TEMPLATE,
      required: true,
    },
    // Profile Section
    profile: {
      firstName: {
        type: String,
        trim: true,
      },
      lastName: {
        type: String,
        trim: true,
      },
      professionalTitle: {
        type: String,
        trim: true,
      },
      email: {
        type: String,
        trim: true,
        lowercase: true,
      },
      phone: String,
      city: String,
      country: String,
      linkedinUrl: String,
      githubUrl: String,
      portfolioUrl: String,
      profilePicture: String,
      profilePicturePublicId: String,
      professionalSummary: String,
    },

    // Education Section
    education: {
      type: [educationSchema],
      default: [],
    },

    // Work Experience Section
    workExperience: {
      type: [workExperienceSchema],
      default: [],
    },

    // Projects Section
    projects: {
      type: [projectSchema],
      default: [],
    },

    // Skills Section
    skills: {
      type: [skillCategorySchema],
      default: [],
    },

    // Certifications Section
    certifications: {
      type: [certificationSchema],
      default: [],
    },

    // Achievements Section
    achievements: {
      type: [achievementSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

// Index for fetching a user's resumes by creation date
resumeSchema.index({ userId: 1, createdAt: -1 });

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
