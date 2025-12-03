import { createTheme } from "@mui/material";

export const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 925,
      lg: 1280,
      xl: 1920,
    },
  },
  colorSchemes: {
    dark: true,
  },
});
