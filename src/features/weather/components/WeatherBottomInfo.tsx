import { FC } from "react";
import Box from "@mui/material/Box";
import { WhiteTypography } from "../../../shared/components/WhiteTypography";

interface IProps {
  title: string;
  value: string;
}

export const WeatherBottomInfo: FC<IProps> = ({ title, value }) => (
  <Box>
    <WhiteTypography>{title}</WhiteTypography>

    <WhiteTypography>{value}</WhiteTypography>
  </Box>
);
