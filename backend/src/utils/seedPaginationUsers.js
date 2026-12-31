// add users for testing
require("dotenv").config({
  path: require("path").resolve(__dirname, "../../.env"),
});

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Role = require("../models/Role");

const seedPaginationUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const roles = await Role.find({
      name: { $in: ["Admin", "Manager", "Employee"] },
    });

    const roleMap = Object.fromEntries(
      roles.map((role) => [role.name, role._id])
    );

    if (!roleMap.Admin || !roleMap.Manager || !roleMap.Employee) {
      throw new Error("Admin, Manager, or Employee role is missing.");
    }

    const password = await bcrypt.hash("Test@12345", 12);

    const testUsers = Array.from({ length: 27 }, (_, index) => {
      const number = String(index + 1).padStart(2, "0");

      const roleNames = ["Employee", "Manager", "Employee"];
      const roleName = roleNames[index % roleNames.length];

      return {
        name: `Pagination Test User ${number}`,
        email: `pagination.test${number}@example.com`,
        password,
        role: roleMap[roleName],
        isActive: true,
      };
    });

    const existingEmails = await User.distinct("email", {
      email: {
        $in: testUsers.map((user) => user.email),
      },
    });

    const newUsers = testUsers.filter(
      (user) => !existingEmails.includes(user.email)
    );

    if (newUsers.length > 0) {
      await User.insertMany(newUsers);
    }

    console.log(`Inserted ${newUsers.length} new test users.`);
    console.log(`Skipped ${existingEmails.length} existing users.`);
    console.log("Test password: Test@12345");
    console.log("Pagination test data is ready.");
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedPaginationUsers();
