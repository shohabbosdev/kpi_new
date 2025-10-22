const mongoose = require("mongoose");
const UserSchema = require("../models/User.js");
const ChairSchema = require("../models/Chair.js");
const SectorItemsSchema = require("../models/SectorItem.js");
const WorkSchema = require("../models/Work.js");
const StatisticsSchema = require("../models/Statistics.js");

const setStatistics = async (req, res) => {
  try {
    const { goat } = req.body;
    if (goat === "Messi") {
      const chairs = await ChairSchema.find();
      const sectorItems = await SectorItemsSchema.find();
      const statistics = [];
      for (let i = 0; i < chairs.length; i++) {
        for (let j = 0; j < sectorItems.length; j++) {
          statistics.push({
            faculty: chairs[i].faculty,
            chair: chairs[i]._id,
            sectorItem: sectorItems[j]._id,
            sector: sectorItems[j].sector,
            given_rate: 0,
            self_rate: 0,
          });
        }
      }
      // await StatisticsSchema.insertMany(statistics);
      return res.json({
        success: true,
      });
    } else {
      return res.status(401).json({
        msg: "No Access",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't set statistics",
    });
  }
};

const getStatistics = async (req, res) => {
  try {
    const params = req.query;
    const { sector, ...teacherParams } = params;

    const [statistics, worksCount, teachersCount, sectorItemsCount] =
      await Promise.all([
        StatisticsSchema.find(params || {}, {
          __v: 0,
        }),
        WorkSchema.countDocuments(params),
        UserSchema.countDocuments({
          role: "teacher",
          ...teacherParams,
        }),
        SectorItemsSchema.countDocuments(params),
      ]);

    res.json({ statistics, worksCount, teachersCount, sectorItemsCount });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get statistics",
    });
  }
};

const resetStats = async (req, res) => {
  try {
    await StatisticsSchema.updateMany({}, { $set: { given_rate: 0 } });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const setAssess = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { id } = req.params;
    const { sectorItem, chair, given_rate, comment } = req.body;
    const [usersCount, work] = await Promise.all([
      UserSchema.countDocuments({
        role: "teacher",
        chair,
      }),
      WorkSchema.findOne(
        { _id: id },
        {},
        {
          session,
        }
      ),
    ]);

    const lastGivenRate = work.given_rate;

    work.comment = comment;
    work.given_rate = given_rate;
    work.rated = true;

    if (!usersCount) {
      throw new Error("Transaction failed in setting rate to work");
    }

    const mustSetRate =
      lastGivenRate === 0
        ? given_rate / usersCount
        : given_rate / usersCount - lastGivenRate / usersCount;

    const [_, statistic] = await Promise.all([
      work.save({ session }),
      StatisticsSchema.findOneAndUpdate(
        { sectorItem, chair },
        {
          $inc: {
            given_rate: mustSetRate,
          },
        },
        {
          new: true,
          session,
        }
      ),
    ]);

    if (!statistic || !work) {
      throw new Error("Transaction failed in setting rate to work");
    }

    await session.commitTransaction();
    session.endSession();

    return res.json({
      success: true,
    });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();

    console.log(error);
    res.status(500).json({
      msg: error.message || "Can't set rate to work",
      error,
    });
  }
};

const updateStatsByWorks = async (req, res) => {
  // const session = await mongoose.startSession();
  // session.startTransaction();
  try {
    const [stats, works, teachers] = await Promise.all([
      StatisticsSchema.find({}, {}),
      WorkSchema.find({}, { chair: 1, self_rate: 1, sector_item: 1 }),
      UserSchema.find({ role: "teacher" }, { chair: 1 }),
    ]);

    const chairsCount = {};

    for (let i = 0; i < teachers.length; i++) {
      const { chair } = teachers[i];
      if (chairsCount[chair]) {
        chairsCount[chair] += 1;
      } else {
        chairsCount[chair] = 1;
      }
    }

    const worksRates = {};

    for (let i = 0; i < works.length; i++) {
      const { chair, self_rate, sector_item } = works[i];
      if (`${chair}_${sector_item}` in worksRates) {
        worksRates[`${chair}_${sector_item}`] += self_rate;
      } else {
        worksRates[`${chair}_${sector_item}`] = self_rate;
      }
    }

    (async () => {
      for (let i = 0; i < Object.keys(worksRates).length; i++) {
        const key = Object.keys(worksRates)[i];
        const [chair, sectorItem] = key.split("_");
        const usersCount = chairsCount[chair];
        const rate = worksRates[key] / usersCount;
        await StatisticsSchema.findOneAndUpdate(
          { sectorItem, chair },
          {
            $set: {
              self_rate: rate,
            },
          },
          {
            new: true,
          }
        );
      }
    })();

    // await session.commitTransaction();
    // session.endSession();

    res.json({ msg: "OK" });
  } catch (error) {
    // await session.abortTransaction();
    // session.endSession();
    console.log(error);
    res.status(500).json({
      msg: error.message || "Can't set rate to work",
      error,
    });
  }
};

module.exports = {
  setStatistics,
  getStatistics,
  resetStats,
  setAssess,
  updateStatsByWorks,
};