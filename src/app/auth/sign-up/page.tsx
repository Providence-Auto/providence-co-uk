"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import {
  AuthLayout,
  authButtonClass,
  authFieldClass,
} from "@/components/authLayout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signUp } from "@/lib/auth-client";

export default function SignUp() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      await signUp.email(
        {
          email,
          password,
          name,
          callbackURL: "/admin",
        },
        {
          onSuccess: () => {
            router.push("/admin");
            toast.success("Account created successfully!");
          },
          onError: (ctx) => {
            toast.error(ctx.error.message);
            setIsLoading(false);
          },
        },
      );
    } catch (_error) {
      toast.error("Something went wrong");
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout title="Create an Account">
      <div className="grid gap-6">
        <form onSubmit={handleSignUp}>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Shehan Doe"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isLoading}
                className={authFieldClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className={authFieldClass}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className={authFieldClass}
              />
            </div>
            <button
              type="submit"
              className={authButtonClass}
              disabled={isLoading}
            >
              {isLoading && <Loader2 className="size-5 animate-spin" />}
              Create Account
            </button>
          </div>
        </form>

        <div className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <Link
            href="/auth/sign-in"
            className="font-semibold text-sapphire underline underline-offset-4"
          >
            Sign in
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
}
