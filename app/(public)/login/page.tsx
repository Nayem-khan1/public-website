"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { StarBackground } from "@/components/StarBackground";
import { useAppTranslation, useLanguage } from "@/contexts/LanguageContext";
import {
  clearStudentSession,
  loginStudent,
  setStudentSession,
} from "@/lib/student-api";

import { DEMO_STUDENT_EMAIL, DEMO_STUDENT_PASSWORD } from "@/lib/demo-session";

const inputClassName =
  "w-full h-12 rounded-xl glass-effect-dark px-4 text-sm outline-none text-white overflow-hidden placeholder:text-white/40 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all duration-300";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useAppTranslation();
  const { locale } = useLanguage();
  const [redirectTo, setRedirectTo] = useState("/dashboard");

  const [email, setEmail] = useState(DEMO_STUDENT_EMAIL);
  const [password, setPassword] = useState(DEMO_STUDENT_PASSWORD);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams(window.location.search);
    const nextPath = params.get("next");
    if (nextPath && /^\/(?:dashboard|checkout)(?:[/?]|$)/.test(nextPath) && !nextPath.includes("\\")) {
      setRedirectTo(nextPath);
    }
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      clearStudentSession();
      const data = await loginStudent({ email, password });
      setStudentSession(data.token);
      router.replace(redirectTo);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("login.loginFailed"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center z-10 py-24 sm:py-32">
      {/* Background layer container for fixed positioning (covers entire screen on large monitors) */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#050505] w-full h-full">
        <StarBackground />

        {/* Ambient Dark Glows */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(241,2,76,0.1)_0%,transparent_100%)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] bg-[radial-gradient(circle,rgba(81,74,137,0.2)_0%,transparent_60%)] blur-[120px]"
          />
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 w-full flex justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-md rounded-[24px] glass-effect-dark border border-white/10 bg-black/40 backdrop-blur-xl p-6 sm:p-10 shadow-[0_0_80px_-20px_rgba(241,2,76,0.3)] relative overflow-hidden"
        >
          {/* Edge highlights */}
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-30 pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />

          <div className="relative z-10">
            <h1 className="mb-2 text-3xl md:text-4xl font-display font-bold text-white tracking-tight text-center sm:text-left">
              {t("login.title")}
            </h1>
            <p className="mb-8 text-sm text-white/70 font-medium text-center sm:text-left">
              {locale === "bn" ? "আগে থেকেই দেওয়া ডেমো তথ্য দিয়ে স্টুডেন্ট ড্যাশবোর্ড দেখুন।" : "Explore the student dashboard with the prefilled demo credentials."}
            </p>

            {error ? (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 rounded-xl border border-primary/40 bg-primary/20 p-4 text-sm font-medium text-white shadow-[0_0_15px_rgba(241,2,76,0.15)]"
              >
                {error}
              </motion.div>
            ) : null}

            <form className="space-y-5" onSubmit={handleLogin}>
              <div className="space-y-2">
                <label className="ml-1 block text-sm font-semibold tracking-wide text-white/90">
                  {t("login.email")}
                </label>
                <div className="relative group">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className={inputClassName}
                    placeholder="student@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="ml-1 block text-sm font-semibold tracking-wide text-white/90">
                  {t("login.password")}
                </label>
                <div className="relative group">
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className={inputClassName}
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="pt-3">
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 rounded-xl bg-primary text-white hover:bg-primary/90 text-base font-bold shadow-[0_0_20px_rgba(241,2,76,0.3)] hover:shadow-[0_0_40px_rgba(241,2,76,0.5)] transition-all duration-500 hover:scale-[1.02] active:scale-[0.98]"
                >
                  {loading ? t("login.signingIn") : t("login.signIn")}
                </Button>
              </div>

            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
