const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db.js");

// Routernig sozlamalari
const authRouter = require("./router/auth.js");
const checkAuth = require("./middlewares/checkAuth.js");
const uploadFileRouter = require("./router/uploadFile.js");
const uploadImgRouter = require("./router/uploadImg.js");
const sectorRouter = require("./router/sector.js");
const sectorItemRouter = require("./router/sectorItem.js");
const facultyRouter = require("./router/faculty.js");
const chairRouter = require("./router/chair.js");
const deadlineRouter = require("./router/deadline.js");
const workRouter = require("./router/work.js");
const statisticsRouter = require("./router/statistics.js");
const excelRouter = require("./router/excel.js");

dotenv.config();
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: ["https://kpi.jbnuu.uz", "http://localhost:9001"],
    credentials: true,
    optionsSuccessStatus: 200,
  })
);
app.use("/uploads", express.static("uploads"));

// Connect to database
connectDB();

const PORT = process.env.PORT || 3000;

const methodNotAllowedHandler = (req, res, next) => {
  res.status(405).json({ error: "Invalid request type." });
};

// ============= Routerlar ================
app.use("/auth", authRouter);
app.use("/api/upload", checkAuth, uploadFileRouter);
app.use("/api/uploadImg", checkAuth, uploadImgRouter);
app.use("/api/sector", sectorRouter);
app.use("/api/sector-item", sectorItemRouter);
app.use("/api/faculty", facultyRouter);
app.use("/api/chair", chairRouter);
app.use("/api/deadline", deadlineRouter);
app.use("/api/work", workRouter);
app.use("/api/statistics", statisticsRouter);
app.use("/api/excel", excelRouter);
app.all("*", methodNotAllowedHandler);

// ============== Fayllarni yuklash===============

app.get("/", (req, res) => {
  res.send("Server running...");
});

app.listen(PORT || 3000, () => {
  console.log(`server run at PORT ${PORT}`);
});