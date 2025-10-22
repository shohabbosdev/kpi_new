const FacultySchema = require("../models/Faculty.js");

const createFaculty = async (req, res) => {
  try {
    const doc = new FacultySchema(req.body);

    const faculty = await doc.save();

    res.json(faculty);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't create faculty",
    });
  }
};

const getFaculties = async (req, res) => {
  try {
    const faculties = await FacultySchema.find();
    res.json(faculties);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get faculties",
    });
  }
};

const getOneFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    const faculty = await FacultySchema.findOne({ _id: id });
    if (!faculty) {
      return res.status(404).json({
        msg: "Faculty not found",
      });
    }
    res.status(200).json(faculty);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get faculty",
    });
  }
};

const deleteFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    FacultySchema.findOneAndDelete({ _id: id }, (err, doc) => {
      if (!doc) {
        return res.status(404).json({
          msg: "Faculty not found",
        });
      }
      if (err) {
        console.log(err);
        return res.status(500).json({
          msg: "Can't delete faculty",
        });
      }
      res.json({
        success: true,
      });
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't delete faculty",
    });
  }
};

const updateFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    const faculty = await FacultySchema.findOneAndUpdate(
      { _id: id },
      req.body,
      {
        new: true,
      }
    );
    if (!faculty) {
      return res.status(404).json({
        msg: "Faculty not found",
      });
    }

    return res.json({
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't update faculty",
    });
  }
};

module.exports = {
  createFaculty,
  getFaculties,
  getOneFaculty,
  deleteFaculty,
  updateFaculty,
};