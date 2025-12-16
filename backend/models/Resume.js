const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  personal: {
    fullName: String,
    email: String,
    phone: String,
    location: String,
    summary: String
  },

  education: [{
    degree: String,
    college: String,
    year: String
  }],

  skills: [String],

  experience: [{
    company: String,
    role: String,
    startDate: String,
    endDate: String
  }],

  projects: [{
    title: String,
    techStack: [String],
    description: String
  }],

  template: String
}, { timestamps: true });

module.exports = mongoose.model("Resume", ResumeSchema);
