import { Box, Button, styled, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import Logo from "../assets/logo.svg?react";
import { useAuth } from "../../features/auth/AuthContext";

const HeaderWrapper = styled("header")(({ theme }) => ({
  backgroundColor: theme.palette.primary.light,
  boxShadow: theme.shadows[5],
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(1, 5),
}));

const HomeLink = styled(RouterLink)({
  display: "flex",
  alignItems: "center",
  textDecoration: "none",
});

export const Header = () => {
  const { user, loading, logout } = useAuth();

  return (
    <HeaderWrapper>
      <HomeLink to="/">
        <Typography variant="h4" component="span" mr={2} color="white">
          Weather App
        </Typography>
        <Logo width={100} height={100} aria-hidden />
      </HomeLink>

      <Box sx={{ ml: "auto" }}>
        {!loading &&
          (user ? (
            <Button color="inherit" sx={{ color: "white" }} onClick={logout}>
              Log out
            </Button>
          ) : (
            <Button component={RouterLink} to="/login" sx={{ color: "white" }}>
              Log in
            </Button>
          ))}
      </Box>
    </HeaderWrapper>
  );
};
