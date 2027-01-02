"use client";

import {
  ArrowRight,
  Building,
  Globe,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import GradientMesh from "@/components/GradientMesh";
import { createDealerProfile } from "@/actions/dealer-actions";
import MinimalHeader from "@/components/MinimalHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signUp } from "@/lib/auth-client";

export default function SignUp() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [website, setWebsite] = useState("");

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1. Sign up the user via Better-Auth
      await signUp.email(
        {
          email,
          password,
          name,
          callbackURL: "/dealer-dashboard",
        },
        {
          onSuccess: async (ctx) => {
            const userId = ctx.data.user.id;
            // 2. Create the associated dealer profile
            const profileRes = await createDealerProfile({
              userId,
              companyName,
              website: website || undefined,
            });

            if (profileRes.success) {
              toast.success("Dealer account registered successfully!");
              router.push("/dealer-dashboard");
            } else {
              toast.error(
                profileRes.message || "Failed to create dealer profile",
              );
              setIsSubmitting(false);
            }
          },
          onError: (ctx) => {
            toast.error(ctx.error.message || "Sign up failed");
            setIsSubmitting(false);
          },
        },
      );
    } catch (_error) {
      toast.error("An unexpected error occurred");
      setIsSubmitting(false);
    }
  };

  const glassInputClasses =
    "h-12 rounded-xl border-black/15 bg-white text-black placeholder:text-zinc-500 focus-visible:border-sapphire focus-visible:ring-4 focus-visible:ring-sapphire/15";

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-4 pt-28 pb-16 text-black">
      <GradientMesh />

      <MinimalHeader />

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-6">
          <h2 className="font-sans mb-2 text-3xl font-bold tracking-tighter text-black md:text-4xl">
            Partner Sign Up
          </h2>
          <p className="text-zinc-600">
            Create your account to obtain your embed widget
          </p>
        </div>

        <Card className="overflow-hidden rounded-[2rem] border-black/8 bg-white shadow-[0_24px_50px_-28px_rgba(0,0,0,0.28)]">
          <CardHeader className="pb-2">
            <CardTitle className="sr-only">Dealer Registration</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignUp} className="space-y-4">
              <div className="space-y-2">
                <Label
                  htmlFor="companyName"
                  className="text-sm font-medium text-black"
                >
                  Company Name
                </Label>
                <div className="relative">
                  <Building className="absolute left-4 top-3.5 h-5 w-5 text-zinc-500" />
                  <Input
                    id="companyName"
                    required
                    placeholder="Elite Motors LLC"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className={`${glassInputClasses} pl-12`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="name"
                  className="text-sm font-medium text-black"
                >
                  Contact Name
                </Label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 h-5 w-5 text-zinc-500" />
                  <Input
                    id="name"
                    required
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`${glassInputClasses} pl-12`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="email"
                  className="text-sm font-medium text-black"
                >
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 h-5 w-5 text-zinc-500" />
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="dealer@showroom.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`${glassInputClasses} pl-12`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="website"
                  className="text-sm font-medium text-black"
                >
                  Website URL (Optional)
                </Label>
                <div className="relative">
                  <Globe className="absolute left-4 top-3.5 h-5 w-5 text-zinc-500" />
                  <Input
                    id="website"
                    placeholder="https://elitemotors.com"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className={`${glassInputClasses} pl-12`}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="password"
                  className="text-sm font-medium text-black"
                >
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 h-5 w-5 text-zinc-500" />
                  <Input
                    id="password"
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`${glassInputClasses} pl-12`}
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="pa-gloss mt-4 flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-full text-base font-semibold transition-feedback"
              >
                {isSubmitting ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    Sign Up <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
