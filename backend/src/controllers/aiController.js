import Resume from "../models/Resume.js";
import genAI from "../config/gemini.js";
import mongoose from "mongoose";

export const generateSummary = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate resume ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

    // Find resume belonging to logged-in user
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

    const {
      profile,
      education,
      workExperience,
      projects,
      skills,
      certifications,
      achievements,
    } = resume;

    // Collect relevant resume information
    const resumeData = {
      professionalTitle: profile?.professionalTitle?.trim() || "",
      education: education || [],
      workExperience: workExperience || [],
      projects: projects || [],
      skills: skills || {},
      certifications: certifications || [],
      achievements: achievements || [],
    };

    // Check whether resume contains useful information
    const hasInformation =
      resumeData.professionalTitle ||
      resumeData.education.length > 0 ||
      resumeData.workExperience.length > 0 ||
      resumeData.projects.length > 0 ||
      Object.values(resumeData.skills).some(
        (skillList) =>
          Array.isArray(skillList) && skillList.length > 0
      ) ||
      resumeData.certifications.length > 0 ||
      resumeData.achievements.length > 0;

    if (!hasInformation) {
      return res.status(400).json({
        success: false,
        message:
          "Please add some resume information before generating a summary",
      });
    }

    // Create Gemini prompt
    const prompt = `
You are a professional resume writer.

Generate a concise and professional resume summary using
the candidate information provided below.

Instructions:
1. Write approximately 50-80 words.
2. Use professional language suitable for a resume.
3. Highlight relevant skills, experience, education, and projects.
4. Focus on the candidate's strengths and professional value.
5. Adapt the summary for freshers if they have no work experience.
6. Do not invent experience, skills, achievements, or qualifications.
7. Do not include headings, bullet points, or explanations.
8. Return only the professional summary.

Candidate Information:
${JSON.stringify(resumeData, null, 2)}
`;

    // Generate summary using Gemini
    const response = await genAI.models.generateContent({
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 200,
      },
    });

    const generatedSummary = response.text?.trim();

    if (!generatedSummary) {
      return res.status(502).json({
        success: false,
        message: "Gemini did not return a summary. Please try again.",
      });
    }

    // Return suggestion without updating MongoDB
    return res.status(200).json({
      success: true,
      message: "Professional summary generated successfully",
      data: {
        generatedSummary,
      },
    });
  } catch (error) {
    console.error("Generate summary error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate professional summary",
    });
  }
};
