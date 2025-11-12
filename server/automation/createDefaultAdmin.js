// automation/createDefaultAdmin.js
import bcrypt from "bcrypt";
import { User } from "../models/userModel.js";

export const createDefaultAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ role: "admin" });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

      await User.create({
        name: process.env.ADMIN_NAME || "Admin",
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
        role: "admin",
        accountVerified: true,
      });

      console.log("✅ Default Admin account created successfully!");
    } else {
      console.log("⚙️ Admin already exists, skipping creation.");
    }
  } catch (error) {
    console.error("❌ Error creating default admin:", error.message);
  }
};
