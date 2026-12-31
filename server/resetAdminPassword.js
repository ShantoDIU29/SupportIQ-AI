import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (question) =>
  new Promise((resolve) => rl.question(question, resolve));

try {
  const password = await ask("Enter your new admin password: ");

  if (password.length < 8) {
    throw new Error("Password must be at least 8 characters.");
  }

  await mongoose.connect(process.env.MONGO_URI);

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.findOneAndUpdate(
    { email: "shantodiu22@gmail.com" },
    {
      $set: {
        password: hashedPassword,
        role: "admin",
      },
    },
    { new: true }
  );

  if (!user) {
    throw new Error("Admin account not found.");
  }

  console.log("Admin password updated successfully!");
  console.log("Admin email:", user.email);
  console.log("Role:", user.role);
} catch (error) {
  console.error("Error:", error.message);
} finally {
  rl.close();
  await mongoose.disconnect().catch(() => {});
}
