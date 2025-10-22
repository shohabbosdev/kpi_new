module.exports = (permissions) => {
  return (req, res, next) => {
    if (permissions.includes(req.role)) {
      next();
    } else {
      return res.status(401).json({
        msg: "You don't have permission to access this page",
      });
    }
  };
};