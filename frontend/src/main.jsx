import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { NotificationsC } from "@features/layout";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <>
    <NotificationsC />
    <App />
  </>
  // </StrictMode>,
);
