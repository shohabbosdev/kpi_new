import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "../layout";
import Dashboard from "../pages/Dashboard";
import Works from "../pages/works";
import Profile from "../pages/profile";
import Login from "../pages/Login";
import Assessment from "../pages/Assessment";
import CreateWork from "../pages/works/create";
import EditWorkPage from "../pages/works/edit";
import SetAssessment from "../pages/Assessment/not-assessed/edit";
import Deadline from "../pages/Deadline";
import Statistics from "../pages/statistics";
import RequiredAuth from "./RequiredAuth";
import Users from "../pages/users";
import CreateUsers from "../pages/users/create";
import UpdateUser from "../pages/users/update";
import useStore from "../store";
import Teachers from "../pages/teachers";
import Detail from "../pages/teachers/Detail";
import React from "react";
import toast from "react-hot-toast";
import AddTeacher from "../pages/teachers/AddTeacher";
import deadlineOver from "../utils/deadlineOver";
import Assessors from "../pages/assessors";

const Router = () => {
  const {
    user,
    deadlineForTeacher: deadline,
    deadlineForAssessor,
  } = useStore();

  React.useEffect(() => {
    if (
      (user.role === "assessor" ? deadlineForAssessor : deadline).data?.end_date
    ) {
      const dayToDeadline = Math.ceil(
        (new Date(
          (user.role === "assessor"
            ? deadlineForAssessor
            : deadline
          ).data?.end_date
        ).getTime() -
          new Date().getTime()) /
          (1000 * 3600 * 24) +
          1
      );
      const deadlineOvered = deadlineOver({
        start_date: (user.role === "assessor" ? deadlineForAssessor : deadline)
          .data?.start_date,
        end_date: (user.role === "assessor" ? deadlineForAssessor : deadline)
          .data?.end_date,
      });
      if (
        !deadlineOvered &&
        dayToDeadline >= 1 &&
        !(user.role === "personnel" || user.role === "director")
      ) {
        setTimeout(() => {
          toast(
            dayToDeadline >= 1
              ? dayToDeadline > 1
                ? `Belgilangan muddat tugashiga ${dayToDeadline} kun qoldi`
                : "Belgilangan muddatning oxirgi kuni"
              : "Belgilangan muddat tugadi",
            {
              icon: "⏰",
              position: "top-center",
              style:
                dayToDeadline >= 1
                  ? {
                      background:
                        dayToDeadline <= 5
                          ? "#ef4444"
                          : dayToDeadline <= 15
                          ? "#eab308"
                          : "#22c55e",
                      color: "white",
                    }
                  : {},
              duration: 5000,
            }
          );
        }, 2000);
      }
    }
  }, [user.role]);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route path="/" element={<Layout />}>
            <Route
              index
              element={
                user.role === "teacher" ? (
                  <Dashboard />
                ) : user.role === "personnel" ? (
                  <Teachers />
                ) : user.role === "assessor" ? (
                  <Assessment />
                ) : (
                  <Statistics />
                )
              }
            />
            <Route
              element={<RequiredAuth allowedRoles={["admin", "personnel"]} />}
            >
              <Route path="add" element={<AddTeacher />} />
            </Route>
            <Route
              element={<RequiredAuth allowedRoles={["admin", "teacher"]} />}
            >
              <Route path="works">
                <Route index element={<Works />} />
                <Route path="create" element={<CreateWork />} />
                <Route path="edit/:id" element={<EditWorkPage />} />
              </Route>
            </Route>
            <Route path="profile" element={<Profile />} />
            <Route
              element={<RequiredAuth allowedRoles={["admin", "assessor"]} />}
            >
              <Route path="assessment">
                <Route index element={<Navigate to="/" replace />} />
                <Route path=":id" element={<SetAssessment />} />
              </Route>
            </Route>
            <Route
              element={
                <RequiredAuth allowedRoles={["admin", "director", "manager"]} />
              }
            >
              <Route path="assessors">
                <Route index element={<Assessors />} />
              </Route>
            </Route>
            <Route
              element={
                <RequiredAuth
                  allowedRoles={[
                    "admin",
                    "director",
                    "manager",
                    "faculty_manager",
                    "chair_manager",
                  ]}
                />
              }
            >
              <Route path="teachers">
                <Route index element={<Teachers />} />
                <Route path=":id" element={<Detail />} />
              </Route>
            </Route>
            <Route
              element={<RequiredAuth allowedRoles={["director", "admin"]} />}
            >
              <Route path="deadline" element={<Deadline />} />
            </Route>
            <Route element={<RequiredAuth allowedRoles={["admin"]} />}>
              <Route path="users">
                <Route index element={<Users />} />
                <Route path="create" element={<CreateUsers />} />
                <Route path="update/:id" element={<UpdateUser />} />
              </Route>
            </Route>
            {/* <Route
            element={
              <RequiredAuth
                allowedRoles={[
                  "admin",
                  "director",
                  "manager",
                  "chair_manager",
                  "faculty_manager",
                ]}
              />
            }
          >
            <Route path="statistics" element={<Statistics />} />
          </Route> */}
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default Router;
