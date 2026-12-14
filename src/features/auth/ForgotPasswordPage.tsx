import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { forgotSchema, type ForgotValues } from "@/lib/schemas";
import { requestPasswordReset } from "@/services/authService";
import { AuthLayout } from "./AuthLayout";

export default function ForgotPasswordPage() {
  const [sentTo, setSentTo] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotValues>({ resolver: zodResolver(forgotSchema), defaultValues: { email: "" } });

  const submit = async ({ email }: ForgotValues) => {
    await requestPasswordReset(email);
    setSentTo(email);
  };

  const back = (
    <Link to="/login" className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
      <ArrowLeft className="h-3.5 w-3.5" /> Back to sign in
    </Link>
  );

  return (
    <AuthLayout title="Reset your password" subtitle="We'll send simulated reset instructions to your email." footer={back}>
      {sentTo ? (
        <div className="rounded-xl border border-success/30 bg-success/10 p-5 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-success" />
          <p className="mt-3 text-sm font-medium text-fg">Check your inbox</p>
          <p className="mt-1 text-sm text-muted">
            If an account exists for <b className="text-fg">{sentTo}</b>, a reset link is on its way. (Simulated – no email is sent.)
          </p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={() => setSentTo(null)}>
            Try another email
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
          <Input id="email" type="email" label="Email" placeholder="you@company.com" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register("email")} />
          <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
            Send reset link
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
