
const Role = require("../models/Role");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

const emptyPermissions = () => ({
  dashboard: {},
  users: {},
  roles: {},
  reports: {},
  settings: {},
  profile: {},
});

const createPermissions = (allowedModules) => {
  const permissions = emptyPermissions();

  allowedModules.forEach((module) => {
    permissions[module] = { view: true };
  });

  return permissions;
};

const defaultRoles = [
  {
    name: "Admin",
    description: "Full application access",
    isSystemRole: true,
    permissions: {
      dashboard: { view: true },
      users: { view: true, create: true, edit: true, delete: true },
      roles: { view: true, create: true, edit: true, delete: true },
      reports: { view: true, create: true, edit: true, delete: true },
      settings: { view: true, create: true, edit: true, delete: true },
      profile: { view: true, edit: true },
    },
  },
  {
    name: "Manager",
    description: "Dashboard and user/report viewer",
    isSystemRole: true,
    permissions: {
      ...createPermissions(["dashboard", "users", "reports", "profile"]),
    },
  },
  {
    name: "Employee",
    description: "Basic application access",
    isSystemRole: true,
    permissions: {
      ...createPermissions(["dashboard", "profile"]),
    },
  },
];

const seedDatabase = async () => {
  try {
    for (const roleData of defaultRoles) {
      await Role.findOneAndUpdate(
        { name: roleData.name },
        { $setOnInsert: roleData },
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log("Default roles initialized");

    const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      console.log("Admin seeding skipped: credentials missing");
      return;
    }

    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      const adminRole = await Role.findOne({ name: "Admin" });

      if (!adminRole) {
        throw new Error("Admin role not found");
      }

      const hashedPassword = await bcrypt.hash(adminPassword, 12);

      await User.create({
        name: "System Administrator",
        email: adminEmail,
        password: hashedPassword,
        role: adminRole._id,
        isActive: true,
      });

      console.log("Initial Admin account created");
    } else {
      console.log("Admin account already exists");
    }
  } catch (error) {
    console.error("Database seeding failed:", error.message);
    throw error;
  }
};

module.exports = seedDatabase;
