import { Navbar } from "@features/layout";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <Box
      sx={{
        width: "100%",
        p: 0,
        m: 0,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        flexGrow: 1,
        overflow: "hidden",
      }}
    >
      <Navbar />
      <Outlet />
    </Box>
  );
};
