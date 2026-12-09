import { FC } from "react";
import Typography, { TypographyProps } from "@mui/material/Typography";

type WhiteTypographyProps = TypographyProps;

export const WhiteTypography: FC<WhiteTypographyProps> = (props) => (
  <Typography {...props} sx={{ color: "#fff" }} />
);
