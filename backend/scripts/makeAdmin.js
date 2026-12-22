require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../src/models/User");

async function makeAdmin() {
  try {
    const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();

    if (!mongoUri) {
      throw new Error("MongoDB connection string is missing.");
    }

    if (!email) {
      throw new Error("ADMIN_EMAIL environment variable is missing.");
    }

    await mongoose.connect(mongoUri);

    const user = await User.findOne({ email });

    if (!user) {
      throw new Error(
        `No account found for ${email}. Register this account first.`,
      );
    }

    user.role = "admin";
    await user.save();

    console.log("--------------------------------");
    console.log("Admin account created successfully!");
    console.log("Email:", user.email);
    console.log("Role:", user.role);
    console.log("--------------------------------");
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

makeAdmin();
