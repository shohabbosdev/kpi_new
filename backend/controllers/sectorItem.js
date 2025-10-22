const SectorItemSchema = require("../models/SectorItem.js");

const createSectorItem = async (req, res) => {
  try {
    const doc = new SectorItemSchema(req.body);

    const sectorItem = await doc.save();

    res.json(sectorItem);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't create sectorItem",
    });
  }
};

const getSectorItems = async (req, res) => {
  try {
    const sectorItems = await SectorItemSchema.find().populate("sector").exec();
    res.json(sectorItems);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get sectorItems",
    });
  }
};

const getOneSectorItem = async (req, res) => {
  try {
    const { id } = req.params;
    const sectorItem = await SectorItemSchema.findOne({ _id: id });
    if (!sectorItem) {
      return res.status(404).json({
        msg: "SectorItem not found",
      });
    }
    res.status(200).json(sectorItem);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get sectorItem",
    });
  }
};

const deleteSectorItem = async (req, res) => {
  try {
    const { id } = req.params;
    SectorItemSchema.findOneAndDelete({ _id: id }, (err, doc) => {
      if (!doc) {
        return res.status(404).json({
          msg: "SectorItem not found",
        });
      }
      if (err) {
        console.log(err);
        return res.status(500).json({
          msg: "Can't delete sectorItem",
        });
      }
      res.json({
        success: true,
      });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't delete sectorItem",
    });
  }
};

const updateSectorItem = async (req, res) => {
  try {
    const { id } = req.params;
    const sectorItem = await SectorItemSchema.findOneAndUpdate(
      { _id: id },
      req.body,
      {
        new: true,
      }
    );
    if (!sectorItem) {
      return res.status(404).json({
        msg: "SectorItem not found",
      });
    }

    return res.json({
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't update sectorItem",
    });
  }
};

module.exports = {
  createSectorItem,
  getSectorItems,
  getOneSectorItem,
  deleteSectorItem,
  updateSectorItem,
};