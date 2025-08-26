import { Route, Routes } from "react-router";
import { mainRoute } from "../../constent/route";
import { Navbar } from "../../component/main";
import Home from "./home";
import Contact from "../contact";

mainRoute;
function MainIndex() {
  return (
    <div>
      <div>
        {/* <Navbar /> */}
      </div>
      <Routes>
        <Route path={mainRoute.home} Component={Home} />
        <Route path={mainRoute.contact} Component={Contact}/>
      </Routes>
    </div>
  );
}

export default MainIndex;
