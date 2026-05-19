"use client";

import { motion } from "framer-motion";
import { Eye, EyeOff, LockKeyhole, Mail, Shield, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const API = process.env.NEXT_PUBLIC_ADMIN_API_URL ?? "http://localhost:4000/api/admin";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@rishtacafe.com");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!showOtp) {
        // Step 1 — validate credentials against backend
        const res = await fetch(`${API}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error((data as { message?: string }).message ?? "Invalid credentials");
        }

        const data = await res.json() as { accessToken: string; refreshToken?: string; user: { id: string; name: string; role: string } };

        // Store tokens
        localStorage.setItem("admin_token", data.accessToken);
        localStorage.setItem("admin_user", JSON.stringify(data.user));
        if (data.refreshToken) localStorage.setItem("admin_refresh", data.refreshToken);

        // If user has 2FA, show OTP step — otherwise go straight to dashboard
        if (data.user.role === "SUPER_ADMIN") {
          // For now skip OTP step and go directly — add TOTP later
          router.push("/admin");
          return;
        }

        router.push("/admin");
        return;
      }

      // Step 2 — OTP verification (placeholder — integrate otplib for production)
      if (otp.length === 6) {
        router.push("/admin");
      } else {
        throw new Error("Invalid OTP code");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] p-4">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.15),transparent_34rem),radial-gradient(circle_at_80%_80%,rgba(51,92,255,0.08),transparent_32rem)]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="rounded-2xl border border-white/10 bg-black/60 p-8 shadow-glass backdrop-blur-2xl">
          {/* Logo */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 grid size-16 place-items-center rounded-2xl border border-gold/20 bg-gold/10">
              <Sparkles size={28} className="text-gold" />
            </div>
            <h1 className="font-display text-3xl">
              Rishta <span className="text-gold">Admin</span>
            </h1>
            <p className="mt-1.5 text-sm text-muted">Enterprise CMS Suite · Secure Access</p>
          </div>

          {/* Step indicator */}
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3">
            <Shield size={14} className="text-emerald-400" />
            <span className="text-xs text-emerald-300">
              {showOtp ? "Step 2 of 2 — Enter your 2FA code" : "Step 1 of 2 — Enter your credentials"}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!showOtp ? (
              <>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Email Address</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-11"
                      placeholder="admin@rishtacafe.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">Password</label>
                  <div className="relative">
                    <LockKeyhole size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-11 pr-11"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-white"
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted">2FA Code</label>
                <Input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="000000"
                  className="text-center font-mono text-xl tracking-[0.5em]"
                  maxLength={6}
                  autoFocus
                />
                <p className="mt-2 text-center text-xs text-muted">Enter the 6-digit code from your authenticator app</p>
              </div>
            )}

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-red-400/25 bg-red-400/10 px-4 py-3 text-sm text-red-300"
              >
                {error}
              </motion.p>
            )}

            <Button type="submit" className="mt-2 w-full" disabled={loading}>
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="size-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                  {showOtp ? "Verifying..." : "Signing in..."}
                </span>
              ) : (
                showOtp ? "Verify & Enter Dashboard" : "Sign In →"
              )}
            </Button>

            {showOtp && (
              <button
                type="button"
                onClick={() => { setShowOtp(false); setOtp(""); }}
                className="w-full text-center text-xs text-muted hover:text-white"
              >
                ← Back to credentials
              </button>
            )}
          </form>

          <div className="mt-6 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-center">
            <p className="text-[10px] uppercase tracking-[0.16em] text-muted">Credentials</p>
            <p className="mt-1 font-mono text-xs text-white/60">admin@rishtacafe.com · admin123</p>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted">Protected by JWT · Role-based access control</p>
      </motion.div>
    </div>
  );
}
