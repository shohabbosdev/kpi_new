const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = (req.headers.authorization || "").split(" ")[1] || "";
  if (!token || token == "null") {
    return res.status(401).send({
      msg: "Unauthorized",
    });
  }
  try {
    const decode = jwt.decode(token, "KPI_JWT_SECRET_KEY");
    if (!decode || decode == "null") {
      return res.status(401).send({
        msg: "Unauthorized",
      });
    }
    if (!decode.id) {
      return res.status(401).send({
        msg: "Unauthorized",
      });
    }
    req.userId = decode.id;
    req.role = decode.role;
    next();
  } catch (error) {
    console.log(error);
    res.status(500).json({
      msg: "Server error",
    });
  }
};