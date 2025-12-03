import { Chip, Typography } from "@mui/material";

export const LabeledChip = ({
  label,
  text,
  size = "small",
  color = "grey",
}) => {
  return (
    <Typography component={"div"} sx={{ display: "flex", gap: 1 }}>
      {label}
      <Chip size={size} label={text} color={color} />
    </Typography>
  );
};
