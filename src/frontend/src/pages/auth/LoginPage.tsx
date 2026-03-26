import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Briefcase,
  Loader2,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";

export function LoginPage() {
  const { login, isLoggingIn, isLoginError, loginError } =
    useInternetIdentity();
  const [tab, setTab] = useState<"login" | "register">("login");

  const features = [
    {
      icon: <Briefcase size={20} />,
      title: "Curated Job Listings",
      desc: "Discover top opportunities from leading companies",
    },
    {
      icon: <TrendingUp size={20} />,
      title: "AI Deep Dive",
      desc: "Get AI-powered resume analysis and match scores",
    },
    {
      icon: <Users size={20} />,
      title: "Direct Messaging",
      desc: "Connect directly with hiring managers",
    },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div
        className="hidden lg:flex flex-col justify-between w-1/2 p-12"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.19 0.06 248) 0%, oklch(0.14 0.05 252) 100%)",
        }}
      >
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "oklch(0.65 0.12 175)" }}
          >
            <Sparkles size={20} className="text-white" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white tracking-tight">
            GoCareer
          </h1>
        </div>

        {/* Hero image */}
        <div className="flex-1 flex items-center justify-center py-12">
          <img
            src="/assets/generated/career-hero.dim_800x600.jpg"
            alt="Career opportunities"
            className="w-full max-w-md rounded-2xl object-cover"
            style={{ opacity: 0.85 }}
          />
        </div>

        {/* Features */}
        <div className="space-y-4">
          <h2 className="text-xl font-display font-bold text-white">
            Your career, elevated.
          </h2>
          <p className="text-sm" style={{ color: "oklch(0.72 0.04 248)" }}>
            GoCareer connects talented professionals with top employers across
            Nigeria.
          </p>
          <div className="space-y-3 pt-2">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: "oklch(0.65 0.12 175 / 0.2)" }}
                >
                  <span style={{ color: "oklch(0.78 0.10 175)" }}>
                    {f.icon}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{f.title}</p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.65 0.03 248)" }}
                  >
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-background">
        <div className="w-full max-w-sm">
          {/* Mobile brand */}
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: "oklch(0.65 0.12 175)" }}
            >
              <Sparkles size={18} className="text-white" />
            </div>
            <h1 className="font-display text-xl font-bold text-foreground">
              GoCareer
            </h1>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 p-1 rounded-xl bg-muted mb-8">
            {(["login", "register"] as const).map((t) => (
              <button
                type="button"
                key={t}
                data-ocid={`auth.${t}.tab`}
                onClick={() => setTab(t)}
                className="flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-150"
                style={
                  tab === t
                    ? {
                        background: "white",
                        color: "oklch(0.17 0.015 258)",
                        boxShadow: "0 1px 4px oklch(0.17 0.015 258 / 0.1)",
                      }
                    : { color: "oklch(0.50 0.008 258)" }
                }
              >
                {t === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            {tab === "login" ? (
              <>
                <div>
                  <h2 className="text-2xl font-display font-bold text-foreground">
                    Welcome back
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Sign in to continue to your dashboard
                  </p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <h2 className="text-2xl font-display font-bold text-foreground">
                    Get started
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    Create your account and start your job search
                  </p>
                </div>
              </>
            )}

            {isLoginError && (
              <div
                className="p-3 rounded-xl text-sm"
                style={{
                  background: "oklch(0.95 0.03 29)",
                  color: "oklch(0.45 0.20 29)",
                }}
                data-ocid="auth.error_state"
              >
                {loginError?.message ||
                  "Authentication failed. Please try again."}
              </div>
            )}

            <Button
              data-ocid="auth.login.primary_button"
              onClick={login}
              disabled={isLoggingIn}
              className="w-full h-11 rounded-xl font-semibold text-sm"
              style={{ background: "oklch(0.65 0.12 175)", color: "white" }}
            >
              {isLoggingIn ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" />{" "}
                  Connecting…
                </>
              ) : (
                <>
                  <span>
                    {tab === "login"
                      ? "Continue with Internet Identity"
                      : "Sign Up with Internet Identity"}
                  </span>
                  <ArrowRight size={16} className="ml-2" />
                </>
              )}
            </Button>

            <div
              className="p-4 rounded-xl text-sm"
              style={{
                background: "oklch(0.92 0.04 175 / 0.5)",
                color: "oklch(0.40 0.10 175)",
              }}
            >
              <p className="font-medium mb-1">About Internet Identity</p>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "oklch(0.50 0.08 175)" }}
              >
                Internet Identity is a secure, anonymous authentication system.
                No passwords needed — authenticate with your device biometrics
                or security key.
              </p>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-muted-foreground mt-8">
            &copy; {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
