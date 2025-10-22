const mongoose = require("mongoose");
const UserSchema = require("../models/User.js");
const ChairSchema = require("../models/Chair.js");
const FacultySchema = require("../models/Faculty.js");
const SectorSchema = require("../models/Sector.js");
const exceljs = require("exceljs");

const exportFile = async (req, res) => {
  const params = req.query;
  if (params.faculty) {
    params.faculty = mongoose.Types.ObjectId(params.faculty);
  } else {
    delete params.faculty;
  }
  if (params.chair) {
    params.chair = mongoose.Types.ObjectId(params.chair);
  } else {
    delete params.chair;
  }

  const { fullName, ...nparams } = params;
  try {
    const workbook = new exceljs.Workbook();
    const worksheet = workbook.addWorksheet("Sheet 1");
    const [sectors, chairs, faculties, result] = await Promise.all([
      SectorSchema.find().lean(),
      ChairSchema.find({}, "-__v -faculty -chair_manager").lean(),
      FacultySchema.find({}, "-__v -faculty_manager").lean(),
      UserSchema.aggregate([
        {
          $match: {
            $and: [
              { fullName: { $regex: fullName || "", $options: "i" } },
              {
                role: "teacher",
                ...nparams,
              },
            ],
          },
        },
        {
          $lookup: {
            from: "works",
            let: { userId: "$_id" },
            pipeline: [{ $match: { $expr: { $eq: ["$$userId", "$user"] } } }],
            as: "works",
          },
        },
        { $unwind: { path: "$works", preserveNullAndEmptyArrays: true } },
        {
          $project: {
            _id: 1,
            fullName: 1,
            post: 1,
            chair: 1,
            faculty: 1,
            rate: {
              $sum: "$works.given_rate",
            },
            sector: "$works.sector",
          },
        },
      ]).exec(),
    ]);

    const arr = sectors.map((sector) => {
      return {
        header: sector.name,
        key: sector._id,
        width: sector.name.length - 3,
      };
    });

    worksheet.columns = [
      { header: "F.I.SH", key: "fullName", width: 30 },
      { header: "Lavozim", key: "post", width: 25 },
      { header: "Fakultet", key: "faculty", width: 25 },
      { header: "Kafedra", key: "chair", width: 35 },
      ...arr,
      { header: "Ball", key: "rate", width: 10 },
    ];

    const uniqueEntries = {};
    result.forEach((item) => {
      const id = item._id;
      let sector = item.sector;
      if (sector) {
        sector = sector.toString();
        if (uniqueEntries[id]) {
          uniqueEntries[id].rate += item.rate;
          if (uniqueEntries[id][sector]) {
            uniqueEntries[id][sector] += item.rate;
          } else {
            uniqueEntries[id][sector] = item.rate;
          }
        } else {
          uniqueEntries[id] = {
            _id: id,
            fullName: item.fullName,
            rate: item.rate,
            post: item.post,
            chair: chairs.find(
              (chair) => chair._id.toString() === item.chair.toString()
            ).name,
            faculty: faculties.find(
              (faculty) => faculty._id.toString() === item.faculty.toString()
            ).name,
            [sector]: item.rate,
          };
        }
      } else {
        if (uniqueEntries[id]) {
          uniqueEntries[id].rate += item.rate;
        } else {
          uniqueEntries[id] = {
            _id: id,
            fullName: item.fullName,
            rate: item.rate,
            post: item.post,
            chair: chairs.find(
              (chair) => chair._id.toString() === item.chair.toString()
            ).name,
            faculty: faculties.find(
              (faculty) => faculty._id.toString() === item.faculty.toString()
            ).name,
          };
        }
      }
    });

    const rows = Object.values(uniqueEntries).map((item) => {
      sectors.forEach((sector) => {
        if (!item[sector._id]) {
          item[sector._id] = 0;
        }
      });
      return {
        fullName: item.fullName,
        post: item.post,
        faculty: item.faculty,
        chair: item.chair,
        rate: item.rate,
        ...item,
      };
    });

    worksheet.addRows(rows);

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", "attachment; filename=export.xlsx");

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
      error,
    });
  }
};

module.exports = {
  exportFile,
};