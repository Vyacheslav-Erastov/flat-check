import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PrivateRoute } from "./Router";
import { SignIn } from "./pages/signin";
import { SignUp } from "./pages/signup";
import { Layout } from "./pages/layout";
import {
  AuthProvider,
  WebSocketProvider,
  BreakPointProvider,
} from "@features/layout";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { theme } from "./styles/theme";
import { TasksPage } from "./pages/tasks";
import { TaskPage } from "./pages/task";

function App() {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
          <WebSocketProvider>
            <ThemeProvider theme={theme}>
              <BreakPointProvider>
                <CssBaseline />
                <Routes>
                  <Route path="/signin" element={<SignIn />} />
                  <Route path="/signup" element={<SignUp />} />
                  <Route path="/" element={<PrivateRoute />}>
                    <Route path="/" element={<Layout />}>
                      <Route path="/" element={<TasksPage />} />
                      <Route path="/:task_id" element={<TaskPage />} />
                      {/* CONTENT */}
                    </Route>
                  </Route>
                </Routes>
              </BreakPointProvider>
            </ThemeProvider>
          </WebSocketProvider>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
