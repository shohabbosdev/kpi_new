const ChairSchema = require("../models/Chair.js");

const createChair = async (req, res) => {
  try {
    const doc = new ChairSchema(req.body);

    const chair = await doc.save();

    res.json(chair);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't create chair",
    });
  }
};

const getChairs = async (req, res) => {
  const params = req.query;
  try {
    const chairs = await ChairSchema.find(params).populate("faculty");
    res.json(chairs);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get chairs",
    });
  }
};

const getOneChair = async (req, res) => {
  try {
    const { id } = req.params;
    const chair = await ChairSchema.findOne({ _id: id });
    if (!chair) {
      return res.status(404).json({
        msg: "Chair not found",
      });
    }
    res.status(200).json(chair);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get chair",
    });
  }
};

const deleteChair = async (req, res) => {
  try {
    const { id } = req.params;
    ChairSchema.findOneAndDelete({ _id: id }, (err, doc) => {
      if (!doc) {
        return res.status(404).json({
          msg: "Chair not found",
        });
      }
      if (err) {
        console.log(err);
        return res.status(500).json({
          msg: "Can't delete chair",
        });
      }
      res.json({
        success: true,
      });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't delete chair",
    });
  }
};

const updateChair = async (req, res) => {
  try {
    const { id } = req.params;
    const chair = await ChairSchema.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });
    if (!chair) {
      return res.status(404).json({
        msg: "Chair not found",
      });
    }

    return res.json({
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't update chair",
    });
  }
};

module.exports = {
  createChair,
  getChairs,
  getOneChair,
  deleteChair,
  updateChair,
};