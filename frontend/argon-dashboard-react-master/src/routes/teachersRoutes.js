import Broadcast from "views/TeacherView/Broadcast";
import CreateClass from "views/TeacherView/CreateClass";
import CreateQues from "views/TeacherView/CreateQues";
import CreateQuiz from "views/TeacherView/CreateQuiz";
import TeacherDasboard from "views/TeacherView/Dasboard";
import Message from "views/TeacherView/Message";
import TeacherProfile from "views/TeacherView/TeacherProfile";
import ViewClass from "views/TeacherView/ViewClass";
import ViewQuiz from "views/TeacherView/ViewQuiz";


var teacherRoutes = [
  {
    path: "/teacherdashboard",
    name: "Dashboard",
    icon: "ni ni-tv-2 text-blue",
    component: <TeacherDasboard />,
    layout: "/admin",

  },
  {
    path: "/createclass",
    name: "Create Class",
    icon: "ni ni-hat-3 text-blue",
    component: <CreateClass />,
    layout: "/admin",
    
  },
  {
    path: "/viewclass",
    name: "View Class",
    icon: "ni ni-album-2 text-blue",
    component: <ViewClass />,
    layout: "/admin",
    
  },
  {
    path: "/createquiz",
    name: "Create Mock Test",
    icon: "ni ni-spaceship text-blue",
    component: <CreateQuiz />,
    layout: "/admin",
    
  },
  {
    path: "/viewquiz",
    name: "View Mock Test",
    icon: "ni ni-single-copy-04 text-blue",
    component: <ViewQuiz />,
    layout: "/admin",
    
  },
  {
    path: "/createques",
    name: "Create Question",
    icon: "ni ni-spaceship text-blue",
    component: <CreateQues />,
    layout: "/admin",
    
  },
  {
    path: "/broadcast",
    name: "Broadcast",
    icon: "ni ni-send text-blue",
    component: <Broadcast />,
    layout: "/admin",
    
  },
  {
    path: "/teacherprofile",
    name: "Profile",
    icon: "ni ni-single-02 text-blue",
    component: <TeacherProfile />,
    layout: "/admin",
    
  },
  {
    path:"/teachermessages",
    name:"Messages",
    icon:"ni ni-chat-round text-blue",
    component:<Message/>,
    layout:"/admin",
  }
];
export default teacherRoutes;;