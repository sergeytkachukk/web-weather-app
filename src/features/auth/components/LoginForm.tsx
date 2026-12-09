import { FC, FormEvent, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  TextField,
  styled,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { WhiteTypography } from "../../../shared/components/WhiteTypography";
import { auth, signInWithPopUp } from "../../../shared/lib/firebase";
import { getAuthErrorMessage } from "../errors";

const FormContainer = styled(Container)(({ theme }) => ({
  marginTop: theme.spacing(8),
}));

const Form = styled("form")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: theme.spacing(2),
}));

const StyledTextField = styled(TextField)({
  "& fieldset": { borderRadius: 10 },
});

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(1),
  padding: theme.spacing(1, 5),
}));

export const LoginForm: FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const run = async (action: () => Promise<unknown>) => {
    setError(null);
    setSubmitting(true);
    try {
      await action();
      navigate("/");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    run(() => signInWithEmailAndPassword(auth, email, password));
  };

  return (
    <FormContainer maxWidth="xs">
      <Form onSubmit={handleSubmit}>
        <WhiteTypography
          variant="h5"
          component="h1"
          sx={{ color: "text.primary" }}
        >
          Log in
        </WhiteTypography>

        {error && (
          <Alert severity="error" sx={{ width: "100%" }}>
            {error}
          </Alert>
        )}

        <StyledTextField
          label="Email"
          type="email"
          autoComplete="email"
          required
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <StyledTextField
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Box sx={{ display: "flex", gap: 2 }}>
          <StyledButton type="submit" variant="contained" disabled={submitting}>
            Log in
          </StyledButton>

          <Button
            component={RouterLink}
            to="/signup"
            variant="outlined"
            sx={{ borderRadius: 1, px: 5, py: 1 }}
          >
            Sign up
          </Button>
        </Box>

        <StyledButton
          startIcon={<GoogleIcon />}
          variant="outlined"
          disabled={submitting}
          onClick={() => run(signInWithPopUp)}
        >
          Continue with Google
        </StyledButton>
      </Form>
    </FormContainer>
  );
};
