
import Index from "views/Index.js";
import AddCollege from "views/examples/AddCollege.js";
import Login from "views/examples/Login.js";
import ViewCollege from "views/examples/ViewCollege.js";
import Message from "views/examples/Message";
import Register from "views/examples/Register";

var routes = [

  {
    path: "/index",
    name: "Dashboard",
    icon: "ni ni-tv-2 text-blue",
    component: <Index />,
    layout: "/admin",

  },

  {
    path: "/add-college",
    name: "Add College",
    icon: "ni ni-single-02 text-blue",
    component: <AddCollege />,
    layout: "/admin",
  },
  {
    path: "/view-college",
    name: "View College",
    icon: "ni ni-bullet-list-67 text-blue",
    component: <ViewCollege />,
    layout: "/admin",
  },
  {
    path: "/messages",
    name: "Messages",
    icon: "ni ni-chat-round text-blue",
    component: <Message />,
    layout: "/admin",
  },
  {
    path: "/login",
    component: <Login />,
    layout: "/auth",
  },
  {
    path: "/register",
    component: <Register />,
    layout: "/auth",
  },

];




export default routes;
