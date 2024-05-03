import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import UserModel from "../models/User";
import WorkSchema from "../models/Work";
import DeadlineSchema from "../models/Deadline";
import StatisticsSchema from "../models/Statistics";
import mongoose from "mongoose";

export const register = async (req, res) => {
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

export const login = async (req, res) => {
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

export const getMe = async (req, res) => {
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

export const update = async (req, res) => {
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

export const updateByAdmin = async (req, res) => {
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
      res.status(401).json({
        msg: "Unauthorized",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, password, newPassword } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ msg: "User not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "Login or password incorrect" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    const token = jwt.sign({ id: user._id }, "KPI_JWT_SECRET_KEY", {
      expiresIn: "1h",
    });
    res.json({
      success: true,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};

export const getUsers = async (req, res) => {
  const { fullName, limit, page, ...params } = req.query;
  const n_page = parseInt(page) - 1 || 0;
  for (let key in params) {
    if (!params[key]) {
      delete params[key];
    }
  }
  try {
    const [users, total] = await Promise.all([
      UserModel.find({
        $and: [
          { fullName: { $regex: fullName || "", $options: "i" } },
          {
            ...params,
          },
        ],
      })
        .populate(["faculty", "chair", "sector"])
        .limit(limit)
        .skip(n_page * limit),
      UserModel.countDocuments({
        $and: [
          { fullName: { $regex: fullName || "", $options: "i" } },
          {
            ...params,
          },
        ],
      }),
    ]);
    res.json({ users, total });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get users",
    });
  }
};

export const getUsersWorks = async (req, res) => {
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
  const limit = 10;
  const skip = (parseInt(req.query.page) - 1 || 0) * limit;

  const { page, email, fullName, ...nparams } = params;
  try {
    const deadline = await DeadlineSchema.findOne({
      for: "teacher",
    });

    let start_date = new Date(deadline.start_date).getTime();
    let end_date = new Date(deadline.end_date).getTime();
    let now = new Date().getTime();
    const deadlineOver = now > end_date + 86400000 || now < start_date;

    const [total, result] = await Promise.all([
      UserModel.countDocuments({
        $and: [
          { fullName: { $regex: fullName || "", $options: "i" } },
          { email: { $regex: email || "", $options: "i" } },
          {
            role: "teacher",
            ...nparams,
          },
        ],
      }),
      UserModel.aggregate([
        {
          $match: {
            $and: [
              { fullName: { $regex: fullName || "", $options: "i" } },
              { email: { $regex: email || "", $options: "i" } },
              {
                role: "teacher",
                ...nparams,
              },
            ],
          },
        },
        { $skip: skip },
        { $limit: limit },

        {
          $lookup: {
            from: "works",
            localField: "_id",
            foreignField: "user",
            as: "works",
          },
        },

        { $unwind: { path: "$works", preserveNullAndEmptyArrays: true } },

        {
          $project: {
            _id: 1,
            email: 1,
            fullName: 1,
            post: 1,
            avatar: 1,
            chair: 1,
            faculty: 1,
            state: 1,
            rate: {
              $sum: deadlineOver ? "$works.given_rate" : "$works.self_rate",
            },
          },
        },
      ]).exec(),
    ]);

    const uniqueEntries = {};
    result.forEach((item) => {
      const id = item._id;

      if (uniqueEntries[id]) {
        uniqueEntries[id].rate += item.rate;
      } else {
        uniqueEntries[id] = {
          _id: id,
          email: item.email,
          fullName: item.fullName,
          rate: item.rate,
          avatar: item.avatar,
          post: item.post,
          chair: item.chair,
          faculty: item.faculty,
          state: item.state,
        };
      }
    });
    return res.json({ users: Object.values(uniqueEntries), total });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      msg: "Can't get users",
      error,
    });
  }
};

export const getUser = async (req, res) => {
  const { id } = req.params;
  const params = req.query;

  try {
    if (params.works) {
      const [user, works] = await Promise.all([
        UserModel.findOne({
          _id: id,
        }).populate(["faculty", "chair", "sector"]),
        WorkSchema.find({ user: id }),
      ]);
      const { password, ...userData } = user._doc;
      res.json({ user: userData, works });
    } else {
      const user = await UserModel.findOne({
        _id: id,
      }).populate(["faculty", "chair", "sector"]);
      const { password, ...userData } = user._doc;
      res.json({ user: userData });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't get users",
    });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const { chair } = req.query;
  const token = "cyWxCJU2bcX-WzP-vbyqPijYSiIjrEgE";
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const [userExists, usersCount] = await Promise.all([
      UserModel.findOne({ _id: id, role: "teacher" }, { _id: 1, chair: 1 }),
      UserModel.countDocuments({ chair, role: "teacher" }),
    ]);
    if (!userExists) {
      return res.status(404).json({ msg: "User not found" });
    }
    if (req.role === "personnel") {
      if (!usersCount) {
        return res.status(404).json({ msg: "Teachers not found" });
      }
      const response = await fetchData(
        `https://student.jbnuu.uz/rest/v1/data/employee-list?page=1&limit=10&type=teacher&search=${userExists.email}`,
        token
      );

      if (response.items.length) {
        return res
          .status(400)
          .json({ msg: "The user has not yet been deleted from hemis" });
      }
      const multiply = usersCount / (usersCount - 1);
      await Promise.all([
        userExists.delete({ session }),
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
      const multiply = usersCount / (usersCount - 1);
      await Promise.all([
        userExists.delete({ session }),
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
    }
    await session.commitTransaction();
    session.endSession();
    res.status(200).json({
      msg: "User deleted",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Can't delete user",
    });
  }
};

const fetchData = (url, token) => {
  return fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((data) => data.json())
    .then(({ data }) => data);
};

const chairs = {
  "401-102-10": {
    chair: "6520edbef8bb69172d31a081",
    faculty: "6520e0c6666e09452799ea3f",
  },
  "401-102-07": {
    chair: "6520f4fdf7dd9ac540542827",
    faculty: "6520e0c6666e09452799ea3f",
  },
  "401-102-02": {
    chair: "6520ed9ef8bb69172d31a07f",
    faculty: "6520e0c6666e09452799ea3f",
  },
  "401-102-05": {
    chair: "6520ed9ef8bb69172d31a07f",
    faculty: "6520e0c6666e09452799ea3f",
  },
  "401-102-06": {
    chair: "6520ede9f8bb69172d31a085",
    faculty: "6520e0c6666e09452799ea3f",
  },
  "401-101-04": {
    chair: "6535f18a9dafaccbfd3f64a7",
    faculty: "6535f15a9dafaccbfd3f64a5",
  },
  "401-102-04": {
    chair: "6520ed42e1d9f5bbc9d74d4e",
    faculty: "6520e0c6666e09452799ea3f",
  },
  "401-102-03": {
    chair: "6520edd5f8bb69172d31a083",
    faculty: "6520e0c6666e09452799ea3f",
  },
  "401-101-03": {
    chair: "6535f1f59dafaccbfd3f64ad",
    faculty: "6535f15a9dafaccbfd3f64a5",
  },
  "401-101-02": {
    chair: "6535f1be9dafaccbfd3f64a9",
    faculty: "6535f15a9dafaccbfd3f64a5",
  },
  "401-101-01": {
    chair: "6535f1de9dafaccbfd3f64ab",
    faculty: "6535f15a9dafaccbfd3f64a5",
  },
};

export const writeTeachersToDB = async (req, res) => {
  const token = (req.headers.authorization || "").split(" ")[1];
  if (!token) {
    return res.status(403).send({
      msg: "No access",
    });
  }

  try {
    const firstArr = await fetchData(
      "https://student.jbnuu.uz/rest/v1/data/employee-list?page=1&limit=10&type=teacher",
      token
    );

    const promises = Array(firstArr.pagination.pageCount - 1)
      .fill(0)
      .map((_, index) => {
        const url = `https://student.jbnuu.uz/rest/v1/data/employee-list?page=${
          index + 2
        }&limit=10&type=teacher`;
        return fetchData(url, token);
      });
    let response = await Promise.all(promises);

    response = [...response, firstArr];

    const uniqueTeachers = {};
    let count = 0;
    response.forEach((res, index) => {
      if (res.items) {
        for (let i = 0; i < res.items.length; i++) {
          let item = res.items[i];
          count++;
          if (count <= res.pagination.totalCount) {
            if (item.employeeStatus.code == "11") {
              if (chairs[item.department.code]) {
                const key = `${item.employee_id_number}_${item.department.code}`;
                if (uniqueTeachers[key]) {
                  uniqueTeachers[key].state = (
                    parseFloat(uniqueTeachers[key].state) +
                    parseFloat(
                      item.employmentStaff.name.split(" ")[0].replace(",", ".")
                    )
                  ).toFixed(2);
                } else {
                  uniqueTeachers[key] = {
                    fullName: `${item.second_name} ${item.first_name}`,
                    email: item.employee_id_number,
                    password:
                      "$2b$10$n6LQv7MyQMy7mTtvJzT0BeBhH5G2GRutTkZy24wlAnMFUMgZQ3sAS",
                    post: item.staffPosition.name
                      ? item.staffPosition.name
                      : "O'qituvchi",
                    role: "teacher",
                    avatar: item.image,
                    chair: chairs[item.department.code].chair,
                    faculty: chairs[item.department.code].faculty,
                    state: item.employmentStaff.name
                      .split(" ")[0]
                      .replace(",", "."),
                  };
                }
              }
            }
          }
        }
      }
    });

    // const users = await UserModel.create(Object.values(uniqueTeachers));
    // console.log(users.length);
    return res.json(Object.values(uniqueTeachers));
  } catch (error) {
    console.error("Error saving data:", error);
    return res.status(500).send("An error occurred while saving data.");
  }
};

export const writeTeacherToDB = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  const { employee_id_number } = req.body;
  const token = "cyWxCJU2bcX-WzP-vbyqPijYSiIjrEgE";
  try {
    const sameEmail = await UserModel.findOne(
      { email: employee_id_number },
      {},
      { session }
    );
    if (sameEmail) {
      return res.status(400).json({ msg: "User already exists" });
    }
    const response = await fetchData(
      `https://student.jbnuu.uz/rest/v1/data/employee-list?page=1&limit=10&type=teacher&search=${employee_id_number}`,
      token
    );

    if (!response.items.length) {
      return res.status(404).json({ msg: "User not found" });
    }

    const uniqueTeachers = {};
    for (let i = 0; i < response.items.length; i++) {
      let item = response.items[i];
      if (item.employeeStatus.code == "11") {
        if (chairs[item.department.code]) {
          const key = `${item.employee_id_number}`;
          if (uniqueTeachers[key]) {
            uniqueTeachers[key].state = (
              parseFloat(uniqueTeachers[key].state) +
              parseFloat(
                item.employmentStaff.name.split(" ")[0].replace(",", ".")
              )
            ).toFixed(2);
          } else {
            uniqueTeachers[key] = {
              fullName: `${item.second_name} ${item.first_name}`,
              email: item.employee_id_number,
              password:
                "$2b$10$n6LQv7MyQMy7mTtvJzT0BeBhH5G2GRutTkZy24wlAnMFUMgZQ3sAS",
              post: item.staffPosition.name
                ? item.staffPosition.name
                : "O'qituvchi",
              role: "teacher",
              avatar: item.image,
              chair: chairs[item.department.code].chair,
              faculty: chairs[item.department.code].faculty,
              state: item.employmentStaff.name.split(" ")[0].replace(",", "."),
            };
          }
        }
      }
    }

    const chair = chairs[response.items[0].department.code].chair;

    const usersCount = await UserModel.countDocuments(
      {
        chair,
        role: "teacher",
      },
      { session }
    );
    const multiply = usersCount === 0 ? 1 : usersCount / (usersCount + 1);
    const [user, statistics] = await Promise.all([
      UserModel.create(Object.values(uniqueTeachers), { session }),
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

    await session.commitTransaction();
    session.endSession();
    return res.status(200).json(user);
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    console.error("Error saving data:", error);
    return res.status(500).send("An error occurred while saving data.");
  }
};

export const updateTeachersByHemis = async (req, res) => {
  const token = "cyWxCJU2bcX-WzP-vbyqPijYSiIjrEgE";

  try {
    const [teachers] = await Promise.all([
      UserModel.find({ role: "teacher", avatar: "" }, { email: 1, avatar: 1 }),
    ]);

    const requests = teachers.map((teacher) => {
      return fetchData(
        `https://student.jbnuu.uz/rest/v1/data/employee-list?page=1&limit=10&type=teacher&search=${teacher.email}`,
        token
      ).then((response) => {
        if (!response.items.length) {
          return res.status(404).json({ msg: "User not found" });
        }
        return response.items[0];
      });
    });

    const responses = await Promise.all(requests);

    const updates = teachers.map((teacher, index) => {
      const hemisTeacher = responses.find(
        (item) => item.employee_id_number === teacher.email
      );
      if (hemisTeacher) {
        teacher.avatar = hemisTeacher.image;
        return teacher.save();
      } else {
        return teacher.save();
      }
    });

    const [newTeachers] = await Promise.all(updates);

    res.json({
      success: true,
      // teachers,
      responses,
      newTeachers,
    });
  } catch (error) {
    console.error("Error saving data:", error);
    return res.status(500).send("An error occurred while saving data.");
  }
};
