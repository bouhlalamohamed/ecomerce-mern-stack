import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import Navbar from "./components/home/header/NavBar/Navbar.jsx";
import { useIsTabletOrMobile } from "../src/resposiveHook/useResponsive.js";
import MobileBottomBar from "../src/components/home/MobileBottomBar.jsx";

function App() {
  return (
    <Box>
      <Navbar />

      <Outlet />
      {useIsTabletOrMobile() && <MobileBottomBar />}
    </Box>
  );
}

export default App;
