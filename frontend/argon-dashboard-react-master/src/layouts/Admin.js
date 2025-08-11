import React from "react";
import { useLocation, Route, Routes, Navigate } from "react-router-dom";
import { Container } from "reactstrap";
import AdminNavbar from "components/Navbars/AdminNavbar.js";
import AdminFooter from "components/Footers/AdminFooter.js";
import Sidebar from "components/Sidebar/Sidebar.js";

import routes from "routes.js";
import adminRoutes from "../routes/adminRoutes";
import teacherRoutes from "../routes/teachersRoutes";

const Admin = (props) => {
  const mainContent = React.useRef(null);
  const location = useLocation();

  // Scroll to top on route change
  React.useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.scrollingElement.scrollTop = 0;
   if (mainContent.current) {
    mainContent.current.scrollTop = 0;
  }
  }, [location]);

  const roleId = parseInt(localStorage.getItem("roleId"));
  let allRoutes = [];
  if (![1, 2, 3].includes(roleId)) {
    return <Navigate to="/auth/login" replace />;
  }

  if (roleId === 1) {
    allRoutes = [...routes];
  } else if (roleId === 2) {
    allRoutes = [...adminRoutes];
  } else if (roleId === 3) {
    allRoutes = [...teacherRoutes];
  }

  // Map route definitions into <Route> elements
  const getRoutes = () => {
    return allRoutes.map((prop, key) => {
      if (prop.layout === "/admin") {
        return <Route path={prop.path} element={prop.component} key={key} />;
      }
      return null;
    });
  };

  // Get brand text based on current route
  const getBrandText = (path) => {
    for (let i = 0; i < allRoutes.length; i++) {
      if (props?.location?.pathname.includes(allRoutes[i].layout + allRoutes[i].path)) {
        return allRoutes[i].name;
      }
    }
    return "Brand";
  };

  return (
    <>
      <Sidebar
        {...props}
        routes={allRoutes}
        logo={{
          innerLink: "/auth/login",
          imgSrc: require("../assets/img/brand/argon-react.png"),
          imgAlt: "...",
        }}
      />

      <div className="main-content" ref={mainContent}>
        <AdminNavbar
          {...props}
          brandText={getBrandText(props?.location?.pathname)}
        />
        <Routes>
          {getRoutes()}
          <Route path="*" element={<Navigate to="/auth/login" replace />} />
        </Routes>
        <Container fluid>
          <AdminFooter />
        </Container>
      </div>
    </>
  );
};

export default Admin;
