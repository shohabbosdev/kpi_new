const SectorSchema = require("../models/Sector.js");

const createSector = async (req, res) => {
  try {
    const doc = new SectorSchema(req.body);

    const sector = await doc.save();

    res.json(sector);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't create sector",
    });
  }
};

const getSectors = async (req, res) => {
  try {
    const sectors = await SectorSchema.find();
    res.json(sectors);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get sectors",
    });
  }
};

const getOneSector = async (req, res) => {
  try {
    const { id } = req.params;
    const sector = await SectorSchema.findOne({ _id: id });
    if (!sector) {
      return res.status(404).json({
        msg: "Sector not found",
      });
    }
    res.status(200).json(sector);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get sector",
    });
  }
};

const deleteSector = async (req, res) => {
  try {
    const { id } = req.params;
    SectorSchema.findOneAndDelete({ _id: id }, (err, doc) => {
      if (!doc) {
        return res.status(404).json({
          msg: "Sector not found",
        });
      }
      if (err) {
        console.log(err);
        return res.status(500).json({
          msg: "Can't delete sector",
        });
      }
      res.json({
        success: true,
      });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't delete sector",
    });
  }
};

const updateSector = async (req, res) => {
  try {
    const { id } = req.params;
    const sector = await SectorSchema.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });
    if (!sector) {
      return res.status(404).json({
        msg: "Sector not found",
      });
    }

    return res.json({
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't update sector",
    });
  }
};

module.exports = {
  createSector,
  getSectors,
  getOneSector,
  deleteSector,
  updateSector,
};