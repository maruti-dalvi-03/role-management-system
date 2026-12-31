const User = require("../models/User");
const Role = require("../models/Role");

const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      activeUsers,
      inactiveUsers,
      totalRoles,
      roleDistribution,
    ] = await Promise.all([
      User.countDocuments(),

      User.countDocuments({ isActive: true }),

      User.countDocuments({ isActive: false }),

      Role.countDocuments(),

      User.aggregate([
        {
          $group: {
            _id: "$role",
            count: { $sum: 1 },
          },
        },
        {
          $lookup: {
            from: "roles",
            localField: "_id",
            foreignField: "_id",
            as: "role",
          },
        },
        {
          $unwind: "$role",
        },
        {
          $project: {
            _id: 0,
            role: "$role.name",
            count: 1,
          },
        },
        {
          $sort: { count: -1 },
        },
      ]),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        totalUsers,
        activeUsers,
        inactiveUsers,
        totalRoles,
        roleDistribution,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
};
