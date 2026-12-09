import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "../features/auth/AuthContext";
import { GuestRoute } from "../features/auth/components/GuestRoute";
import { WeatherPage } from "../features/weather/components/WeatherPage";
import { Header } from "../shared/components/Header";
import { Spinner } from "../shared/ui/Spinner";

// Login/signup pull in the Firebase auth UI code; only load it when visited.
const LoginForm = lazy(() =>
  import("../features/auth/components/LoginForm").then((m) => ({
    default: m.LoginForm,
  }))
);
const SignupForm = lazy(() =>
  import("../features/auth/components/SignupForm").then((m) => ({
    default: m.SignupForm,
  }))
);

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false } },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
          <Header />
          <Suspense fallback={<Spinner className="m-auto" />}>
            <Routes>
              <Route path="/" element={<WeatherPage />} />

              <Route element={<GuestRoute />}>
                <Route path="/login" element={<LoginForm />} />
                <Route path="/signup" element={<SignupForm />} />
              </Route>

              {/* Legacy URL from before the routing cleanup */}
              <Route path="/main" element={<Navigate to="/" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </BrowserRouter>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
