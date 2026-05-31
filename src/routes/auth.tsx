import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Snowflake } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [{ title: "Admin Sign In — Olive Tech" }, { name: "robots", content: "noindex" }],
  }),
  component: Auth,
});

function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin" });
    });
  }, [navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    if (mode === "forgot") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      setLoading(false);
      setMsg(error ? error.message : "Check your email for a password reset link.");
      return;
    }
    const fn =
      mode === "login"
        ? supabase.auth.signInWithPassword({ email, password })
        : supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: `${window.location.origin}/admin` },
          });
    const { error } = await fn;
    setLoading(false);
    if (error) {
      setMsg(error.message);
      return;
    }
    if (mode === "signup") {
      setMsg("Account created. You can now sign in.");
      setMode("login");
    } else {
      navigate({ to: "/admin" });
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[image:var(--gradient-hero)] px-4">
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-elegant)]">
        <Link to="/" className="mb-6 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground">
            <Snowflake className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold">Olive Tech</span>
        </Link>
        <h1 className="font-display text-3xl font-semibold">
          {mode === "login"
            ? "Admin sign in"
            : mode === "signup"
              ? "Create admin account"
              : "Reset password"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "login"
            ? "Manage your product catalog."
            : mode === "signup"
              ? "Only approved emails receive admin access."
              : "We'll email you a secure reset link."}
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
            />
          </div>
          {mode !== "forgot" && (
            <div>
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
              />
            </div>
          )}
          {msg && (
            <p className="rounded-lg bg-secondary px-3 py-2 text-sm text-secondary-foreground">
              {msg}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[image:var(--gradient-primary)] py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-all hover:shadow-[var(--shadow-elegant)] disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign in"
                : mode === "signup"
                  ? "Create account"
                  : "Send reset link"}
          </button>
        </form>

        <div className="mt-4 flex flex-col gap-2 text-center text-sm text-muted-foreground">
          {mode === "login" && (
            <>
              <button
                onClick={() => {
                  setMode("forgot");
                  setMsg(null);
                }}
                className="hover:text-foreground"
              >
                Forgot password?
              </button>
              <button
                onClick={() => {
                  setMode("signup");
                  setMsg(null);
                }}
                className="hover:text-foreground"
              >
                No account yet? Create one
              </button>
            </>
          )}
          {mode === "signup" && (
            <button
              onClick={() => {
                setMode("login");
                setMsg(null);
              }}
              className="hover:text-foreground"
            >
              Already have an account? Sign in
            </button>
          )}
          {mode === "forgot" && (
            <button
              onClick={() => {
                setMode("login");
                setMsg(null);
              }}
              className="hover:text-foreground"
            >
              Back to sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
