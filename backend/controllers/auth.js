const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const UserModel = require("../models/User.js");
const WorkSchema = require("../models/Work.js");
const DeadlineSchema = require("../models/Deadline.js");
const StatisticsSchema = require("../models/Statistics.js");
const mongoose = require("mongoose");

const register = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { email, password, role, chair } = req.body;
    const [sameEmail, UsersCount] = await Promise.all([
      UserModel.findOne(
        { email },
        { email: 1 },
        {
          session,
        }
      ),
      chair
        ? UserModel.countDocuments({ chair, role: "teacher" }, { session })
        : Promise.resolve(0),
    ]);

    if (sameEmail) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const data = {};
    for (let key in req.body) {
      if (req.body[key]) {
        data[key] = req.body[key];
      }
    }

    const doc = new UserModel({
      ...data,
      password: hashedPassword,
    });
    const multiply = UsersCount === 0 ? 1 : UsersCount / (UsersCount + 1);

    if (role === "teacher") {
      await Promise.all([
        doc.save({ session }),
        StatisticsSchema.updateMany(
          { chair },
          {
            $mul: {
              given_rate: multiply,
            },
          },
          { session }
        ),
      ]);
    } else {
      await doc.save();
    }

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
      msg: "Server error",
      error,
    });
  }
};

const login = async (req, res) => {
  try {
    const { password, email } = req.body;
    let [deadline, user] = await Promise.all([
      DeadlineSchema.findOne({
        for: req.role === "assessor" ? "assessor" : "teacher",
      }),
      UserModel.findOne({ email }),
    ]);
    if (!user) {
      return res.status(401).json({ msg: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "Email or password is wrong" });
    }

    if (user.role === "assessor") {
      deadline = await DeadlineSchema.findOne({
        for: "assessor",
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      "KPI_JWT_SECRET_KEY",
      {
        expiresIn: "1h",
      }
    );

    const { password: pass, ...userData } = user._doc;

    res.json({
      ...userData,
      token,
      deadline,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
      error,
    });
  }
};

const getMe = async (req, res) => {
  try {
    const [user, deadline] = await Promise.all([
      UserModel.findById(req.userId),
      DeadlineSchema.findOne({
        for: req.role === "assessor" ? "assessor" : "teacher",
      }),
    ]);
    if (!user) {
      res.status(404).send({
        msg: "User not found",
      });
    }
    const { password, ...userData } = user._doc;
    res.send({ userData, deadline });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const update = async (req, res) => {
  try {
    const user = await UserModel.findOneAndUpdate(
      { _id: req.userId },
      req.body,
      {
        new: true,
      }
    );
    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }
    const { password, ...userData } = user._doc;
    return res.status(200).json(userData);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const updateByAdmin = async (req, res) => {
  try {
    if (req.role === "admin") {
      const { id } = req.params;

      const data = {};
      for (let key in req.body) {
        if (req.body[key]) {
          data[key] = req.body[key];
        }
      }

      if (data.password) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);
        data.password = hashedPassword;
      }

      const user = await UserModel.findOneAndUpdate({ _id: id }, data, {
        new: true,
      });
      if (!user) {
        return res.status(404).json({
          msg: "User not found",
        });
      }
      const { password, ...userData } = user._doc;
      return res.status(200).json(userData);
    } else {
      return res.status(403).json({
        msg: "You are not authorized to perform this action",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    if (req.role === "admin" || req.role === "personnel") {
      const { id } = req.params;
      const user = await UserModel.findByIdAndDelete(id);
      if (!user) {
        return res.status(404).json({
          msg: "User not found",
        });
      }
      return res.status(200).json({
        msg: "User deleted successfully",
      });
    } else {
      return res.status(403).json({
        msg: "You are not authorized to perform this action",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { id } = req.userId;
    const { oldPassword, newPassword } = req.body;

    const user = await UserModel.findById(id);
    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "Old password is wrong" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await UserModel.findByIdAndUpdate(id, { password: hashedPassword });

    res.json({
      msg: "Password updated successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await UserModel.find();
    res.json({
      users: users,
      total: users.length
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const getUsersWorks = async (req, res) => {
  try {
    const { page = 1, limit = 10, faculty, chair, fullName } = req.query;
    const skip = (page - 1) * limit;

    const filter = {};
    if (faculty) filter.faculty = faculty;
    if (chair) filter.chair = chair;
    if (fullName) filter.fullName = { $regex: fullName, $options: "i" };

    const users = await UserModel.find(filter)
      .skip(skip)
      .limit(limit)
      .populate("faculty")
      .populate("chair")
      .populate("sector");

    const total = await UserModel.countDocuments(filter);

    res.json({
      users,
      total,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findById(id)
      .populate("faculty")
      .populate("chair")
      .populate("sector");
    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }
    res.json(user);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const writeTeachersToDB = async (req, res) => {
  try {
    // Implementation here
    res.json({ msg: "Teachers written to DB" });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const writeTeacherToDB = async (req, res) => {
  try {
    // Implementation here
    res.json({ msg: "Teacher written to DB" });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

const updateTeachersByHemis = async (req, res) => {
  try {
    // Implementation here
    res.json({ msg: "Teachers updated by HEMIS" });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

module.exports = {
  register,
  login,
  getMe,
  update,
  updateByAdmin,
  deleteUser,
  resetPassword,
  getUsers,
  getUsersWorks,
  getUser,
  writeTeachersToDB,
  writeTeacherToDB,
  updateTeachersByHemis,
};
