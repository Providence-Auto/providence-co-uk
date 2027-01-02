"use client";

import { ArrowLeft, Loader2, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import {
  AuthLayout,
  authButtonClass,
  authFieldClass,
} from "@/components/authLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await authClient.requestPasswordReset({
        email,
        redirectTo: "/auth/reset-password",
      });
      setIsSubmitted(true);
      toast.success("Reset link sent.");
    } catch (_error) {
      toast.error("Failed to send reset email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle={
          <>
            We have sent a password reset link to{" "}
            <span className="font-medium text-black">{email}</span>.
          </>
        }
      >
        <div className="text-center">
          <Mail className="mx-auto mb-5 size-8 text-sapphire" aria-hidden />
          <p className="mb-6 text-sm text-zinc-600">
            Didn't receive the email? Check your spam folder or try again.
          </p>
          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="text-sm font-semibold text-sapphire underline underline-offset-4"
          >
            Try another email
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your email address and we'll send you a link to reset your password."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="reset-email">Email</Label>
          <Input
            id="reset-email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={authFieldClass}
          />
        </div>
        <button type="submit" className={authButtonClass} disabled={isLoading}>
          {isLoading ? <Loader2 className="size-5 animate-spin" /> : null}
          Send Reset Link
        </button>
      </form>
      <Link
        href="/auth/sign-in"
        className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-black"
      >
        <ArrowLeft className="size-4" />
        Back to Sign In
      </Link>
    </AuthLayout>
  );
}
