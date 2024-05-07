import {
  mdiAccountCircle,
  mdiAccountGroup,
  mdiCalendarClockOutline,
  mdiFileDocumentEditOutline,
  mdiMonitorDashboard,
  mdiAccountMultipleCheck,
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
    icon: mdiAccountMultipleCheck,
    title: "Baholovchilar",
    link: "/assessors",
    allowedRoles: ["admin", "director", "manager"],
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
  {
    icon: mdiAccountCircle,
    title: "Profil",
    link: "/profile",
    allowedRoles: ["all"],
  },
];

export default menuItems;
