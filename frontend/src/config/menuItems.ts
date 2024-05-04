import {
  mdiAccountCircle,
  mdiAccountGroup,
  mdiCalendarClockOutline,
  mdiFileDocumentEditOutline,
  mdiMonitorDashboard,
} from "@mdi/js";

const menuItems = [
  {
    icon: mdiMonitorDashboard,
    title: "Asosiy sahifa",
    link: "/",
    allowedRoles: [
      "teacher",
      "admin",
      "director",
      "manager",
      "faculty_manager",
      "chair_manager",
      "assessor",
      "personnel",
    ],
  },
  {
    icon: mdiFileDocumentEditOutline,
    title: "Topshiriqlar",
    link: "/works",
    allowedRoles: ["teacher", "admin"],
  },
  // {
  //   icon: mdiChartLine,
  //   title: "Statistics",
  //   link: "/statistics",
  //   allowedRoles: [
  //     "director",
  //     "manager",
  //     "admin",
  //     "faculty_manager",
  //     "chair_manager",
  //   ],
  // },
  {
    icon: mdiAccountCircle,
    title: "Profil",
    link: "/profile",
    allowedRoles: ["all"],
  },
  // {
  //   icon: mdiCheckboxMultipleMarkedCircleOutline,
  //   title: "Assessment",
  //   link: "/assessment",
  //   allowedRoles: ["assessor", "admin"],
  // },
  {
    icon: mdiAccountGroup,
    title: "O'qituvchilar",
    link: "/teachers",
    allowedRoles: [
      "director",
      "admin",
      "manager",
      "faculty_manager",
      "chair_manager",
    ],
  },
  {
    icon: mdiAccountGroup,
    title: "Foydalanuvchilar",
    link: "/users",
    allowedRoles: ["admin"],
  },
  {
    icon: mdiCalendarClockOutline,
    title: "Deadline",
    link: "/deadline",
    allowedRoles: ["director", "admin"],
  },
];

export default menuItems;
