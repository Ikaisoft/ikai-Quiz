import AddStudent from "views/AdminViews/AddStudent";
import Addteachers from "views/AdminViews/AddTeachers";
import AdminMessage from "views/AdminViews/AdminMessage";
import AdminProfile from "views/AdminViews/AdminProfile";
import AddDepartment from "views/AdminViews/AddDepartment";
import ViewStudents from "views/AdminViews/ViewStudents";
import ViewTeahcer from "views/AdminViews/ViewTeacher";
import Dashboard from "views/AdminViews/Dashboard";


var adminRoutes = [
  {
    path: "/admindashboard",
    name: "Dashboard",
    icon: "ni ni-tv-2 text-blue",
    component: <Dashboard />,
    layout: "/admin",

  },
  {
    path: "/addpartment",
    name: "Department",
    icon: "ni ni-building text-blue",
    component: <AddDepartment />,
    layout: "/admin"
  },
  {
    path: "/addstudent",
    name: "Add Student",
    icon: "ni ni-single-02 text-blue",
    component: <AddStudent />,
    layout: "/admin",

  },
  {
    path: "/viewStudents",
    name: "View Students",
    icon: "ni ni-chart-bar-32 text-blue",
    component: <ViewStudents />,
    layout: "/admin",

  },
  {
    path: "/addteachers",
    name: "Add Teachers",
    icon: "ni ni-briefcase-24 text-blue",
    component: <Addteachers />,
    layout: "/admin",

  },
  {
    path: "/viewTeacher",
    name: "View Teacher",
    icon: "ni ni-chart-bar-32 text-blue",
    component: <ViewTeahcer />,
    layout: "/admin",

  },

  {
    path: "/adminprofile",
    name: "Profile",
    icon: "ni ni-tie-bow text-blue",
    component: <AdminProfile />,
    layout: "/admin",

  },
  {
    path: "/adminmessages",
    name: "Messages",
    icon: "ni ni-chat-round text-blue",
    component: <AdminMessage />,
    layout: "/admin",
  },

];
export default adminRoutes;