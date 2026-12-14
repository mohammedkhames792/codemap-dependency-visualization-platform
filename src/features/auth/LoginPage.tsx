import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Sparkles } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { DEMO_ACCOUNT } from "@/constants";
import { loginSchema, type LoginValues } from "@/lib/schemas";
import { useAuthStore } from "@/stores/authStore";
import { AuthLayout } from "./AuthLayout";
import { PasswordInput } from "./PasswordInput";

export default function LoginPage() {
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema), defaultValues: { email: "", password: "", remember: true } });

  const submit = async (values: LoginValues) => {
    setFormError(null);
    try {
      const user = await login(values.email, values.password, values.remember);
      toast.success(`Welcome back, ${user.name.split(" ")[0]}`);
      navigate(from, { replace: true });
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Unable to sign in.");
    }
  };

  const useDemo = () => {
    setValue("email", DEMO_ACCOUNT.email, { shouldValidate: true });
    setValue("password", DEMO_ACCOUNT.password, { shouldValidate: true });
    void handleSubmit(submit)();
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to explore your project architecture."
      footer={
        <>
          New to CodeMap?{" "}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <Input id="email" type="email" autoComplete="email" label="Email" placeholder="you@company.com" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register("email")} />
        <PasswordInput
          id="password"
          autoComplete="current-password"
          label="Password"
          placeholder="••••••••"
          error={errors.password?.message}
          labelAside={
            <Link to="/forgot-password" className="text-xs text-primary hover:underline">
              Forgot password?
            </Link>
          }
          {...register("password")}
        />
        <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
          <input type="checkbox" className="h-4 w-4 rounded border-line accent-primary" {...register("remember")} />
          Remember me for 30 days
        </label>
        {formError && (
          <div role="alert" className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {formError}
          </div>
        )}
        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
          Sign in
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-subtle">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
      <Button variant="secondary" size="lg" className="w-full" icon={<Sparkles className="h-4 w-4 text-accent" />} onClick={useDemo} disabled={isSubmitting}>
        Continue with demo account
      </Button>
      <p className="mt-3 text-center font-mono text-[11px] text-subtle">
        {DEMO_ACCOUNT.email} · {DEMO_ACCOUNT.password}
      </p>
    </AuthLayout>
  );
}
