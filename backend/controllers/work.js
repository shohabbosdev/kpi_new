const WorkSchema = require("../models/Work.js");
const UserSchema = require("../models/User.js");
const StatisticsSchema = require("../models/Statistics.js");
const mongoose = require("mongoose");

const createWork = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { sector_item, chair, self_rate } = req.body;
    const [usersCount, workExists] = await Promise.all([
      UserSchema.countDocuments(
        {
          role: "teacher",
          chair,
        },
        { session }
      ),
      WorkSchema.exists(
        {
          user: req.userId,
          sector_item,
        },
        {},
        { session }
      ),
    ]);

    if (!usersCount) {
      throw new Error("Transaction failed in setting rate to work");
    }

    if (workExists) {
      return res.status(400).json({ msg: "Work already exists!" });
    }
    const doc = new WorkSchema({ ...req.body, user: req.userId });

    const rate = self_rate / usersCount;
    const [_, statistic] = await Promise.all([
      doc.save({ session }),
      StatisticsSchema.findOneAndUpdate(
        { sectorItem: sector_item, chair },
        {
          $inc: {
            self_rate: rate,
          },
        },
        {
          new: true,
          session,
        }
      ),
    ]);
    await doc.populate(["sector", "sector_item", "user"]);

    if (!statistic) {
      throw new Error("Transaction failed in setting rate to work");
    }

    await session.commitTransaction();
    session.endSession();

    return res.json(doc);
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.log(error);
    res.status(500).json({
      msg: "Can't create work",
    });
  }
};

const getWorks = async (req, res) => {
  const { limit, page, ...params } = req.query;
  const n_page = parseInt(page) - 1 || 0;
  for (let key in params) {
    if (!params[key]) {
      delete params[key];
    }
  }
  if (!params.capacity) {
    params.user = req.userId;
  }
  try {
    const [works, total] = await Promise.all([
      WorkSchema.find(params)
        .limit(limit)
        .skip(n_page * limit)
        .populate(["sector", "sector_item", "user"])
        .exec(),
      WorkSchema.countDocuments(params),
    ]);

    res.json({ works, total });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get works",
    });
  }
};

const getUncheckedWorksBySectors = async (req, res) => {
  try {
    const pipeline = [
      {
        $group: {
          _id: "$sector",
          uncheckedWorks: {
            $sum: {
              $cond: [{ $eq: ["$rated", false] }, 1, 0],
            },
          },
          allWorks: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "sectors",
          localField: "_id",
          foreignField: "_id",
          as: "sector",
        },
      },
      {
        $lookup: {
          from: "users",
          let: { sectorId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$sector", "$$sectorId"] },
                    { $eq: ["$role", "assessor"] },
                  ],
                },
              },
            },
            {
              $project: {
                _id: 1,
                fullName: 1,
                avatar: 1,
                post: 1,
              },
            },
          ],
          as: "user",
        },
      },
      {
        $project: {
          _id: 0,
          sector: { $arrayElemAt: ["$sector", 0] },
          uncheckedWorks: 1,
          allWorks: 1,
          user: {
            $arrayElemAt: ["$user", 0],
          },
        },
      },
    ];

    const results = await WorkSchema.aggregate(pipeline).exec();

    res.status(200).json(results);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get works",
    });
  }
};

const getOneWork = async (req, res) => {
  try {
    const { id } = req.params;
    const work = await WorkSchema.findOne({ _id: id })
      .populate(["sector", "sector_item", "user"])
      .exec();
    if (!work) {
      return res.status(404).json({
        msg: "Work not found",
      });
    }
    res.status(200).json(work);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get work",
    });
  }
};

const deleteWork = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { id } = req.params;
    const work = await WorkSchema.findOne({ _id: id }, {}, { session });
    if (!work) {
      return res.status(404).json({
        msg: "Work not found",
      });
    }

    const [stats, usersCount] = await Promise.all([
      StatisticsSchema.findOne(
        {
          sectorItem: work.sector_item,
          chair: work.chair,
        },
        {},
        { session }
      ),
      UserSchema.countDocuments(
        {
          role: "teacher",
          chair: work.chair,
        },
        { session }
      ),
    ]);

    if (!stats) {
      throw new Error("Statistics not found");
    }

    const lastRate = work.self_rate;

    const rate = lastRate === 0 ? 0 : (lastRate / usersCount) * -1;

    await Promise.all([
      work.delete({ session }),
      stats.updateOne(
        {
          $inc: {
            self_rate: rate,
          },
        },
        { session }
      ),
    ]);

    await session.commitTransaction();
    session.endSession();
    res.json({
      success: true,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.log(error);
    res.status(500).json({
      msg: "Can't delete work",
    });
  }
};

const updateWork = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { id } = req.params;
    const { self_rate, text, files, chair } = req.body;
    const [work, usersCount] = await Promise.all([
      WorkSchema.findOne({ _id: id }, {}, { session }),
      UserSchema.countDocuments({ chair, role: "teacher" }),
    ]);

    if (!work) {
      throw new Error({
        msg: "Work not found",
      });
    }

    if (!usersCount) {
      throw new Error({
        msg: "Teachers not found",
      });
    }

    const lastRate = work.self_rate;

    const rate =
      lastRate === 0
        ? self_rate / usersCount
        : self_rate / usersCount - lastRate / usersCount;

    work.self_rate = self_rate;
    work.text = text;
    work.files = files;

    const [newWork] = await Promise.all([
      work.save({ session }),
      StatisticsSchema.findOneAndUpdate(
        { sectorItem: work.sector_item, chair },
        {
          $inc: {
            self_rate: rate,
          },
        },
        {
          new: true,
          session,
        }
      ),
    ]);

    await session.commitTransaction();
    session.endSession();
    return res.json(newWork);
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.log(error);
    res.status(500).json({
      msg: "Can't update work",
      error,
    });
  }
};

module.exports = {
  createWork,
  getWorks,
  getUncheckedWorksBySectors,
  getOneWork,
  deleteWork,
  updateWork,
};