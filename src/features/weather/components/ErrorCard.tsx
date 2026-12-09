import { FC } from "react";
import { Box, styled } from "@mui/material";
import { WhiteTypography } from "../../../shared/components/WhiteTypography";

const ErrorWrapper = styled(Box)(({ theme }) => ({
  borderRadius: 15,
  padding: theme.spacing(2.5),
  width: 400,
  height: 100,
  backgroundColor: theme.palette.primary.dark,
}));

interface IProps {
  message: string;
  title?: string;
}

export const ErrorCard: FC<IProps> = ({
  message,
  title = "Oops! Something went wrong",
}) => {
  return (
    <ErrorWrapper role="alert">
      <WhiteTypography variant="h5">{title}</WhiteTypography>

      <WhiteTypography>{message}</WhiteTypography>
    </ErrorWrapper>
  );
};
