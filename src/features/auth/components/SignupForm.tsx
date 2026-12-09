import { FC, FormEvent, useState } from "react";
import { Alert, Button, Container, TextField, styled } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { db, signUpWithEmailAndPassword } from "../../../shared/lib/firebase";
import { WhiteTypography } from "../../../shared/components/WhiteTypography";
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

export const SignupForm: FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const { user } = await signUpWithEmailAndPassword(email, password);
      // The account already exists at this point; a failed profile write must not block sign-up.
      await setDoc(doc(db, "users", user.uid), {
        email,
        createdAt: serverTimestamp(),
        settings: {},
      }).catch((err) => console.error("Failed to create user profile", err));
      navigate("/");
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <FormContainer maxWidth="xs">
      <Form onSubmit={handleSubmit}>
        <WhiteTypography
          variant="h5"
          component="h1"
          sx={{ color: "text.primary" }}
        >
          Sign up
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
          autoComplete="new-password"
          required
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <StyledTextField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          required
          fullWidth
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <Button type="submit" variant="contained" disabled={submitting}>
          Sign up
        </Button>
      </Form>
    </FormContainer>
  );
};
