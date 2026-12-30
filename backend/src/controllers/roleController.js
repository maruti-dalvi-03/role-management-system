const mongoose = require("mongoose");

const Role = require("../models/Role");
const User = require("../models/User");

const VALID_MODULES = [
  "dashboard",
  "users",
  "roles",
  "reports",
  "settings",
  "profile",
];

const VALID_ACTIONS = ["view", "create", "edit", "delete"];

// Create an empty permission object
const getEmptyPermissions = () =>
  Object.fromEntries(
    VALID_MODULES.map((module) => [
      module,
      {
        view: false,
        create: false,
        edit: false,
        delete: false,
      },
    ])
  );

// Validate and merge permissions
const normalizePermissions = (input, existing = null) => {
  if (
    !input ||
    typeof input !== "object" ||
    Array.isArray(input)
  ) {
    throw new Error("Invalid permissions object.");
  }

  const result = existing
    ? existing.toObject
      ? existing.toObject()
      : { ...existing }
    : getEmptyPermissions();

  const unknownModules = Object.keys(input).filter(
    (module) => !VALID_MODULES.includes(module)
  );

  if (unknownModules.length) {
    throw new Error(`Invalid modules: ${unknownModules.join(", ")}`);
  }

  for (const [module, actions] of Object.entries(input)) {
    if (
      !actions ||
      typeof actions !== "object" ||
      Array.isArray(actions)
    ) {
      throw new Error(`Invalid permissions for ${module}.`);
    }

    const unknownActions = Object.keys(actions).filter(
      (action) => !VALID_ACTIONS.includes(action)
    );

    if (unknownActions.length) {
      throw new Error(`Invalid actions: ${unknownActions.join(", ")}`);
    }

    for (const [action, value] of Object.entries(actions)) {
      if (typeof value !== "boolean") {
        throw new Error(`${module}.${action} must be a boolean.`);
      }

      result[module][action] = value;
    }
  }

  return result;
};

// GET /api/roles
const getRoles = async (req, res, next) => {
  try {
    const roles = await Role.aggregate([
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "role",
          as: "assignedUsers",
        },
      },
      {
        $addFields: {
          assignedUsersCount: { $size: "$assignedUsers" },
        },
      },
      {
        $project: {
          assignedUsers: 0,
        },
      },
      {
        $sort: { createdAt: -1 },
      },
    ]);

    res.status(200).json({
      success: true,
      data: { roles },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/roles/:id
const getRoleById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role ID.",
      });
    }

    const role = await Role.findById(req.params.id).lean();

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found.",
      });
    }

    const assignedUsersCount = await User.countDocuments({
      role: role._id,
    });

    res.status(200).json({
      success: true,
      data: {
        role: {
          ...role,
          assignedUsersCount,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/roles
const createRole = async (req, res, next) => {
  try {
    const { name, description = "", permissions = {} } = req.body;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Role name must contain at least 2 characters.",
      });
    }

    if (name.trim().length > 50) {
      return res.status(400).json({
        success: false,
        message: "Role name cannot exceed 50 characters.",
      });
    }

    if (typeof description !== "string" || description.length > 200) {
      return res.status(400).json({
        success: false,
        message: "Description must be a string of at most 200 characters.",
      });
    }

    const existingRole = await Role.findOne({
      name: name.trim(),
    });

    if (existingRole) {
      return res.status(409).json({
        success: false,
        message: "A role with this name already exists.",
      });
    }

    const validatedPermissions = normalizePermissions(permissions);

    const role = await Role.create({
      name: name.trim(),
      description: description.trim(),
      permissions: validatedPermissions,
      isSystemRole: false,
    });

    res.status(201).json({
      success: true,
      message: "Role created successfully.",
      data: { role },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Role name already exists.",
      });
    }

    if (error.message.startsWith("Invalid") ||
        error.message.includes("must be a boolean")) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

// PUT /api/roles/:id
const updateRole = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role ID.",
      });
    }

    const role = await Role.findById(req.params.id);

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found.",
      });
    }

    const { name, description, permissions } = req.body;

    if (name !== undefined) {
      if (
        typeof name !== "string" ||
        name.trim().length < 2 ||
        name.trim().length > 50
      ) {
        return res.status(400).json({
          success: false,
          message: "Role name must be between 2 and 50 characters.",
        });
      }

      if (role.isSystemRole && name.trim() !== role.name) {
        return res.status(403).json({
          success: false,
          message: "System role names cannot be changed.",
        });
      }

      const duplicate = await Role.findOne({
        name: name.trim(),
        _id: { $ne: role._id },
      });

      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: "Role name already exists.",
        });
      }

      role.name = name.trim();
    }

    if (description !== undefined) {
      if (
        typeof description !== "string" ||
        description.length > 200
      ) {
        return res.status(400).json({
          success: false,
          message: "Description must be a string of at most 200 characters.",
        });
      }

      role.description = description.trim();
    }

    if (permissions !== undefined) {
      role.permissions = normalizePermissions(
        permissions,
        role.permissions
      );
    }

    await role.save();

    res.status(200).json({
      success: true,
      message: "Role updated successfully.",
      data: { role },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Role name already exists.",
      });
    }

    if (
      error.message.startsWith("Invalid") ||
      error.message.includes("must be a boolean")
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

// DELETE /api/roles/:id
const deleteRole = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role ID.",
      });
    }

    const role = await Role.findById(req.params.id);

    if (!role) {
      return res.status(404).json({
        success: false,
        message: "Role not found.",
      });
    }

    if (role.isSystemRole) {
      return res.status(403).json({
        success: false,
        message: "System roles cannot be deleted.",
      });
    }

    const assignedUsers = await User.countDocuments({
      role: role._id,
    });

    if (assignedUsers > 0) {
      return res.status(409).json({
        success: false,
        message: "Cannot delete a role assigned to users.",
        data: { assignedUsers },
      });
    }

    await role.deleteOne();

    res.status(200).json({
      success: true,
      message: "Role deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRoles,
  getRoleById,
  createRole,
  updateRole,
  deleteRole,
};