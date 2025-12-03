import { Chip } from "@mui/material";

export const MultilineChip = ({ sx = {}, label, onClick, size = "medium" }) => {
  return (
    <>
      {onClick && (
        <Chip
          sx={{
            wordBreak: "break-all",
            height: "auto",
            "& .MuiChip-label": {
              display: "block",
              whiteSpace: "normal",
            },
            ...sx,
          }}
          label={label}
          onClick={onClick}
          size={size}
        />
      )}
      {!onClick && (
        <Chip
          sx={{
            wordBreak: "break-all",
            height: "auto",
            "& .MuiChip-label": {
              display: "block",
              whiteSpace: "normal",
            },
            ...sx,
          }}
          label={label}
          size={size}
        />
      )}
    </>
  );
};
