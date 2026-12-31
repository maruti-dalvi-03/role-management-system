const User = require("../models/User");
const Role = require("../models/Role");

const getUserOverviewReport = async (req, res, next) => {
  try {
    const [
      totalUsers,
      activeUsers,
      inactiveUsers,
      totalRoles,
      roleDistribution,
      registrationTrend,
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

      User.aggregate([
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        {
          $sort: {
            "_id.year": 1,
            "_id.month": 1,
          },
        },
        {
          $project: {
            _id: 0,
            year: "$_id.year",
            month: "$_id.month",
            count: 1,
          },
        },
      ]),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        overview: {
          totalUsers,
          activeUsers,
          inactiveUsers,
          totalRoles,
        },
        roleDistribution,
        registrationTrend,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserOverviewReport,
};