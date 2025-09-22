import { AuthLayout } from "@/components/auth-layout";
import { LoginForm } from "@/components/login-form";

export default function AuthPage() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}
