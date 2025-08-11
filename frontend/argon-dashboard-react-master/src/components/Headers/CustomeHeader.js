
import { Container, Row, Col } from "reactstrap";

const Customeheader = () => {
  const Name = localStorage.getItem("name") || "User";
  return (
    <>
      <div className="header pb-8 pt-5">
        <span className="mask bg-gradient-default opacity-8" />
      </div>
    </>
  );
};

export default Customeheader;
