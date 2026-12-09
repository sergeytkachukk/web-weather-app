import { Link } from "react-router-dom";
import Logo from "../assets/logo.svg?react";
import { useAuth } from "../../features/auth/AuthContext";
import { Button, buttonClasses } from "../ui/Button";
import { cn } from "../lib/cn";
import { ThemeToggle } from "./ThemeToggle";
import { UnitsToggle } from "./UnitsToggle";

export const Header = () => {
  const { user, loading, logout } = useAuth();

  return (
    <header className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 py-4 sm:px-6">
      <Link to="/" className="flex items-center gap-2 rounded-lg">
        <Logo className="h-9 w-9" aria-hidden />
        <span className="text-lg font-semibold tracking-tight">Weather</span>
      </Link>

      <div className="ml-auto flex items-center gap-3">
        <UnitsToggle />
        <ThemeToggle />

        {!loading &&
          (user ? (
            <Button variant="secondary" className="h-9 px-4" onClick={logout}>
              Log out
            </Button>
          ) : (
            <Link
              to="/login"
              className={cn(buttonClasses("secondary"), "h-9 px-4")}
            >
              Log in
            </Link>
          ))}
      </div>
    </header>
  );
};
