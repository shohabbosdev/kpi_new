const DeadlineSchema = require("../models/Deadline.js");

module.exports = async (req, res, next) => {
  const deadline = await DeadlineSchema.findOne({
    for: req.role === "assessor" ? "assessor" : "teacher",
  });
  let start_date = new Date(deadline.start_date).getTime();
  let end_date = new Date(deadline.end_date).getTime();
  let now = new Date().getTime();
  if (now < start_date || now > parseInt(end_date) + 86400000) {
    return res.status(403).json({
      msg: "Deadline is over",
    });
  }
  next();
};