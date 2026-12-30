
const mongoose = require("mongoose");

const permissionSchema = new mongoose.Schema(
  {
    view: { type: Boolean, default: false },
    create: { type: Boolean, default: false },
    edit: { type: Boolean, default: false },
    delete: { type: Boolean, default: false },
  },
  { _id: false }
);

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 50,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    permissions: {
      dashboard: { type: permissionSchema, default: () => ({}) },
      users: { type: permissionSchema, default: () => ({}) },
      roles: { type: permissionSchema, default: () => ({}) },
      reports: { type: permissionSchema, default: () => ({}) },
      settings: { type: permissionSchema, default: () => ({}) },
      profile: { type: permissionSchema, default: () => ({}) },
    },

    isSystemRole: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Role", roleSchema);
