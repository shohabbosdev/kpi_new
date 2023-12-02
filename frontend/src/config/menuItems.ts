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
    title: "Dashboard",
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
    title: "Works",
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
    title: "Profile",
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
    title: "Teachers",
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
    title: "Users",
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
