import { ReactNode } from "react";
import { Card } from "../../../shared/ui/Card";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export const AuthLayout = ({ title, subtitle, children }: AuthLayoutProps) => (
  <main className="mx-auto w-full max-w-md px-4 pb-16 pt-6 sm:pt-12">
    <Card className="animate-fade-in p-6 sm:p-8">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mb-6 mt-1 text-sm text-muted">{subtitle}</p>
      {children}
    </Card>
  </main>
);
