"use client";

import { Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { toast } from "sonner";
import {
  AuthLayout,
  authButtonClass,
  authFieldClass,
} from "@/components/authLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (!token) {
    return (
      <div className="flex flex-col items-center justify-center space-y-4 text-center p-4">
        <div className="font-semibold text-red-600">Invalid Link</div>
        <p className="text-sm text-zinc-600">
          This password reset link is missing the required token. Please request
          a new one.
        </p>
        <button
          type="button"
          className="text-sm font-semibold text-sapphire underline underline-offset-4"
          onClick={() => router.push("/auth/forgot-password")}
        >
          Back to Forgot Password
        </button>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsLoading(true);

    try {
      const { error } = await authClient.resetPassword({
        newPassword: password,
        token,
      });

      if (error) {
        toast.error(error.message || "Failed to reset password");
      } else {
        toast.success("Password reset successfully!");
        router.push("/auth/sign-in");
      }
    } catch (_err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="new-password">New Password</Label>
        <Input
          id="new-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          className={authFieldClass}
          placeholder="Min. 8 characters"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="confirm-password">Confirm Password</Label>
        <Input
          id="confirm-password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          placeholder="Re-enter password"
          className={authFieldClass}
        />
      </div>
      <button type="submit" className={authButtonClass} disabled={isLoading}>
        {isLoading ? <Loader2 className="size-5 animate-spin" /> : null}
        Reset Password
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <AuthLayout
      title="Set new password"
      subtitle="Please enter your new password below."
    >
      {/* Suspense is required here because useSearchParams needs client-side context */}
      <Suspense
        fallback={
          <div className="flex justify-center p-8">
            <Loader2 className="animate-spin" />
          </div>
        }
      >
        <ResetPasswordForm />
      </Suspense>
    </AuthLayout>
  );
}
