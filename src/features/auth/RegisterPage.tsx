import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, User } from "lucide-react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { registerSchema, type RegisterValues } from "@/lib/schemas";
import { useAuthStore } from "@/stores/authStore";
import { cn } from "@/utils/cn";
import { AuthLayout } from "./AuthLayout";
import { PasswordInput } from "./PasswordInput";

function strength(pw: string): number {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 12) s++;
  return s;
}

export default function RegisterPage() {
  const registerUser = useAuthStore((s) => s.register);
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema), defaultValues: { name: "", email: "", password: "", confirm: "" } });
  const pw = useWatch({ control, name: "password" }) ?? "";
  const score = strength(pw);

  const submit = async (values: RegisterValues) => {
    setFormError(null);
    try {
      const user = await registerUser({ name: values.name, email: values.email, password: values.password });
      toast.success(`Account created – welcome, ${user.name.split(" ")[0]}!`, { description: "A complete demo project is ready for you." });
      navigate("/", { replace: true });
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Unable to create account.");
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start mapping dependencies in seconds."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <Input id="name" autoComplete="name" label="Full name" placeholder="Ada Lovelace" leftIcon={<User className="h-4 w-4" />} error={errors.name?.message} {...register("name")} />
        <Input id="email" type="email" autoComplete="email" label="Work email" placeholder="you@company.com" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register("email")} />
        <div>
          <PasswordInput id="password" autoComplete="new-password" label="Password" placeholder="At least 8 characters" error={errors.password?.message} {...register("password")} />
          <div className="mt-2 flex gap-1" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={cn("h-1 flex-1 rounded-full bg-line transition-colors", i < score && (score <= 1 ? "bg-danger" : score === 2 ? "bg-warning" : "bg-success"))} />
            ))}
          </div>
        </div>
        <PasswordInput id="confirm" autoComplete="new-password" label="Confirm password" placeholder="Repeat password" error={errors.confirm?.message} {...register("confirm")} />
        {formError && (
          <div role="alert" className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {formError}
          </div>
        )}
        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
          Create account
        </Button>
      </form>
    </AuthLayout>
  );
}
