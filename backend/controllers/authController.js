import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

/* ==========================================
   USER REGISTER
========================================== */
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    let exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ msg: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashed,
      role: "user"
    });

    const token = generateToken(user.id);

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).send("Server error");
  }
};

/* ==========================================
   USER LOGIN
========================================== */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ msg: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ msg: "Invalid credentials" });

    const token = generateToken(user.id);

    return res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).send("Server error");
  }
};

/* ==========================================
   ADMIN LOGIN
========================================== */
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await User.findOne({ email, role: "admin" });
    if (!admin)
      return res.status(400).json({ msg: "Admin not found" });

    const match = await bcrypt.compare(password, admin.password);
    if (!match)
      return res.status(400).json({ msg: "Invalid password" });

    const token = generateToken(admin.id);

    return res.json({
      token,
      user: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role
      }
    });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).send("Server error");
  }
};

/* ==========================================
   USER / ADMIN PROFILE
========================================== */
export const getProfile = async (req, res) => {
  res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
    profilePic: req.user.profilePic || ""
  });
};

/* ==========================================
   ADMIN CHANGE PASSWORD
========================================== */
export const changeAdminPassword = async (req, res) => {
  try {
    const adminId = req.user.id;
    const { oldPassword, newPassword } = req.body;

    const admin = await User.findById(adminId);
    if (!admin) return res.status(400).json({ msg: "Admin not found" });

    const match = await bcrypt.compare(oldPassword, admin.password);
    if (!match) return res.status(400).json({ msg: "Incorrect old password" });

    admin.password = await bcrypt.hash(newPassword, 10);
    await admin.save();

    return res.json({ msg: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

/* ==========================================
   ADMIN UPDATE PROFILE
========================================== */
export const updateAdminProfile = async (req, res) => {
  try {
    const adminId = req.user.id;
    const { name, email } = req.body;

    const admin = await User.findById(adminId);
    if (!admin) return res.status(404).json({ msg: "Admin not found" });

    admin.name = name || admin.name;
    admin.email = email || admin.email;

    await admin.save();

    res.json({
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    });
  } catch (err) {
    console.error("updateAdminProfile error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

/* ==========================================
   ADMIN PHOTO UPLOAD
========================================== */
export const uploadAdminPhoto = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ msg: "No file uploaded" });

    const admin = await User.findById(req.user.id);
    if (!admin) return res.status(404).json({ msg: "Admin not found" });

    admin.profilePic = `/uploads/profile/${req.file.filename}`;
    await admin.save();

    res.json({
      msg: "Profile photo updated",
      profilePic: admin.profilePic
    });
  } catch (err) {
    console.error("Upload photo error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

/* ==========================================
   REMOVE ADMIN PHOTO
========================================== */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const removeAdminPhoto = async (req, res) => {
  try {
    const admin = await User.findById(req.user.id);
    if (!admin) return res.status(404).json({ msg: "Admin not found" });

    if (admin.profilePic) {
      const oldPath = path.join(__dirname, "..", admin.profilePic);
      fs.unlink(oldPath, () => {});
    }

    admin.profilePic = "";
    await admin.save();

    res.json({ msg: "Profile picture removed", profilePic: "" });
  } catch (err) {
    console.error("Remove photo error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
