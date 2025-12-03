import { Alert } from "@mui/material";
import { useEffect } from "react";

export const Toast = ({ message, handleClose, severity, sx = {} }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      handleClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [handleClose]);

  return (
    <Alert
      onClose={handleClose}
      severity={severity}
      variant="filled"
      sx={{ width: "100%", ...sx }}
    >
      {message}
    </Alert>
  );
};
