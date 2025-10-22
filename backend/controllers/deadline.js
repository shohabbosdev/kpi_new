const DeadlineSchema = require("../models/Deadline.js");

const createDeadline = async (req, res) => {
  try {
    const { passing_rate, start_date, end_date, for: forr } = req.body;
    const doc = new DeadlineSchema({
      passing_rate,
      start_date: Date(start_date),
      end_date: Date(end_date),
      for: forr,
    });

    const deadline = await doc.save();

    res.json(deadline);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't create deadline",
    });
  }
};

const getDeadlines = async (req, res) => {
  const params = req.query;
  try {
    const deadline = await DeadlineSchema.findOne(params || {});
    res.json(deadline);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get deadlines",
    });
  }
};

// const getOneDeadline = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deadline = await DeadlineSchema.findOne({ _id: id });
//     if (!deadline) {
//       return res.status(404).json({
//         msg: "Deadline not found",
//       });
//     }
//     res.status(200).json(deadline);
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({
//       msg: "Can't get deadline",
//     });
//   }
// };

// const deleteDeadline = async (req, res) => {
//   try {
//     const { id } = req.params;
//     DeadlineSchema.findOneAndDelete({ _id: id }, (err, doc) => {
//       if (!doc) {
//         return res.status(404).json({
//           msg: "Deadline not found",
//         });
//       }
//       if (err) {
//         console.log(err);
//         return res.status(500).json({
//           msg: "Can't delete deadline",
//         });
//       }
//       res.json({
//         success: true,
//       });
//     });
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({
//       msg: "Can't delete deadline",
//     });
//   }
// };

const updateDeadline = async (req, res) => {
  try {
    const { start_date, end_date, passing_rate } = req.body;
    const { for: forr } = req.query;
    const deadline = await DeadlineSchema.findOneAndUpdate(
      { for: forr || "teacher" },
      { start_date, end_date, passing_rate },
      { new: true }
    );
    if (!deadline) {
      return res.status(404).json({
        msg: "Deadline not found",
      });
    }
    res.json(deadline._doc);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't update deadline",
    });
  }
};

module.exports = {
  createDeadline,
  getDeadlines,
  updateDeadline,
};