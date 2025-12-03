import { useTheme } from "@emotion/react";
import { useMediaQuery } from "@mui/material";
import { setCurrentBreakPoint } from "@store/current-breakpoint";
import { createContext, useEffect } from "react";

const BreakPointContext = createContext();

export const BreakPointProvider = ({ children }) => {
  const theme = useTheme();

  const isXs = useMediaQuery(theme.breakpoints.only("xs"));
  const isSm = useMediaQuery(theme.breakpoints.only("sm"));
  const isMd = useMediaQuery(theme.breakpoints.only("md"));
  const isLg = useMediaQuery(theme.breakpoints.only("lg"));

  useEffect(() => {
    if (isXs) setCurrentBreakPoint("xs");
    else if (isSm) setCurrentBreakPoint("sm");
    else if (isMd) setCurrentBreakPoint("md");
    else setCurrentBreakPoint("lg");
  }, [isSm, isXs, isMd, isLg]);

  return (
    <BreakPointContext.Provider value={{}}>
      {children}
    </BreakPointContext.Provider>
  );
};
