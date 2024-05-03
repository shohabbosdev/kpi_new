import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db";

// Router imports
import authRouter from "./router/auth";
import checkAuth from "./middlewares/checkAuth";
import uploadFileRouter from "./router/uploadFile";
import uploadImgRouter from "./router/uploadImg";
import sectorRouter from "./router/sector";
import sectorItemRouter from "./router/sectorItem";
import facultyRouter from "./router/faculty";
import chairRouter from "./router/chair";
import deadlineRouter from "./router/deadline";
import workRouter from "./router/work";
import statisticsRouter from "./router/statistics";
import excelRouter from "./router/excel";

dotenv.config();
const app = express();
app.use(express.json());
app.use(
  cors({
    origin: ["https://kpi.jbnuu.uz"],
    credentials: true,
    optionsSuccessStatus: 200,
  })
);
app.use("/uploads", express.static("uploads"));
connectDB();
const PORT = process.env.PORT || 3000;

const methodNotAllowedHandler = (req, res, next) => {
  res.status(405).json({ error: "Invalid request type." });
};

// ============= Router ================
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

// ============== Upload files ===============

app.get("/", (req, res) => {
  res.send("Server running...");
});

app.listen(PORT || 3000, () => {
  console.log(`server run at PORT ${PORT}`);
});
