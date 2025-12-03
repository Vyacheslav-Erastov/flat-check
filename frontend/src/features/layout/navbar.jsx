import {
  Box,
  Grid2,
  IconButton,
  useColorScheme,
  Button,
  Typography,
} from "@mui/material";
import { useAuth } from "@features/layout";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useNavigate } from "react-router-dom";
import { TaskCreateDialog } from "@features/tasks/task-create-dialog";
import { useState } from "react";

export const Navbar = () => {
  const auth = useAuth();

  const navigate = useNavigate();

  const { mode, setMode } = useColorScheme();

  const handleThemeMode = () => {
    setMode(mode === "light" ? "dark" : "light");
  };

  const [taskOpen, setTaskOpen] = useState(false)

  return (
    <>
      <TaskCreateDialog open={taskOpen} handleClose={() => setTaskOpen(false)} />
      <Box
        sx={{ minHeight: "55px", borderBottom: "1px solid rgb(232, 234, 238)" }}
      >
        <Grid2 container sx={{ height: "100%" }}>
          <Grid2
            size={5}
            sx={{
              display: "flex",
              justifyContent: "start",
              alignItems: "center",
            }}
          >
            <Typography
              variant="h6"
              color="primary"
              sx={{ cursor: "pointer", pl: 3 }}
              onClick={() => navigate("/")}
            >
              FlatCheck
            </Typography>
          </Grid2>
          <Grid2
            size={2}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* CENTER */}
            <Button variant="outlined" size="small" onClick={() => setTaskOpen(true)}>
              Создать задачу
            </Button>
          </Grid2>
          <Grid2
            size={5}
            sx={{
              display: "flex",
              justifyContent: "end",
              alignItems: "center",
              pr: 2,
              gap: 1,
            }}
          >
            {/* END */}
            <IconButton onClick={handleThemeMode}>
              {mode === "dark" ? (
                <LightModeIcon color="primary" />
              ) : (
                <DarkModeIcon color="primary" />
              )}
            </IconButton>
            <Button variant="outlined" size="small" onClick={() => auth.logOut()}>
              Выйти
            </Button>
          </Grid2>
        </Grid2>
      </Box>
    </>
  );
};
