const MESSAGES: Record<string, string> = {
  "auth/invalid-credential": "Email or password is incorrect",
  "auth/user-not-found": "Email or password is incorrect",
  "auth/wrong-password": "Email or password is incorrect",
  "auth/invalid-email": "Enter a valid email address",
  "auth/email-already-in-use": "An account with this email already exists",
  "auth/weak-password": "Password must be at least 6 characters",
  "auth/too-many-requests": "Too many attempts, try again later",
  "auth/network-request-failed": "Network error, check your connection",
  "auth/popup-closed-by-user": "Sign-in was cancelled",
};

const errorCode = (error: unknown): string | undefined =>
  typeof error === "object" && error !== null && "code" in error
    ? String((error as { code: unknown }).code)
    : undefined;

export const getAuthErrorMessage = (error: unknown): string => {
  const code = errorCode(error);
  return (code && MESSAGES[code]) || "Something went wrong, please try again";
};
