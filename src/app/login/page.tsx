"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

type Language = "ar" | "en";
type Mode = "login" | "register" | "forgot";

const copy = {
  ar: {
    back: "العودة إلى الرئيسية", eyebrow: "مساحة عملك تبدأ من هنا",
    login: "مرحباً بعودتك", loginSub: "سجّل دخولك لمتابعة مشاريعك الإبداعية.",
    register: "أنشئ حسابك", registerSub: "ابدأ رحلتك في بناء وتجربة أفكار الويب.",
    forgot: "استعادة كلمة المرور", forgotSub: "أدخل بريدك الإلكتروني لاستعادة الوصول إلى حسابك.",
    name: "الاسم الكامل", email: "البريد الإلكتروني", password: "كلمة المرور",
    confirm: "تأكيد كلمة المرور", loginAction: "تسجيل الدخول", registerAction: "إنشاء الحساب",
    forgotAction: "إرسال رابط الاستعادة", google: "المتابعة باستخدام Google",
    or: "أو باستخدام البريد الإلكتروني", noAccount: "ليس لديك حساب؟", hasAccount: "لديك حساب بالفعل؟",
    create: "إنشاء حساب جديد", signIn: "تسجيل الدخول", forgotLink: "نسيت كلمة المرور؟",
    backLogin: "العودة لتسجيل الدخول", passwordHint: "8 أحرف على الأقل",
    show: "إظهار", hide: "إخفاء", required: "يرجى تعبئة هذا الحقل.",
    invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.", mismatch: "كلمتا المرور غير متطابقتين.",
    localNotice: "واجهة تسجيل الدخول جاهزة، لكن خدمة المصادقة لم تُربط بعد. لم يتم تسجيل دخولك أو إرسال أي طلب.",
    googleNotice: "تسجيل الدخول عبر Google سيتاح بعد إعداد مزود المصادقة.",
    recoveryNotice: "نموذج الاستعادة جاهز للربط بخدمة البريد والمصادقة.",
    registerNotice: "نموذج إنشاء الحساب جاهز للربط بخدمة المصادقة.",
    loginSuccess: "تم تسجيل الدخول بنجاح.",
    registerSuccess: "تم إنشاء الحساب وتسجيل الدخول بنجاح.",
    authFailed: "تعذر إتمام العملية. تحقق من البيانات وحاول مرة أخرى.",
    duplicateEmail: "هذا البريد الإلكتروني مسجل بالفعل.",
    recoveryUnavailable: "استعادة كلمة المرور غير مفعلة حالياً. لم يتم إرسال أي رسالة.",
    brandLine: "Build. Create. Simulate.", sideTitle: "حوّل أفكارك إلى تجارب قابلة للحياة.",
    sideText: "أنشئ نماذج المواقع، اختبر الواجهات، وشارك أفكارك في مساحة واحدة.",
    secure: "مساحة منظمة لمشاريعك", footer: "© 2026 ABODI MAIDAN. جميع الحقوق محفوظة."
  },
  en: {
    back: "Back to home", eyebrow: "Your workspace starts here",
    login: "Welcome back", loginSub: "Sign in to continue building your projects.",
    register: "Create your account", registerSub: "Start building and testing your web ideas.",
    forgot: "Reset your password", forgotSub: "Enter your email address to recover your account.",
    name: "Full name", email: "Email address", password: "Password",
    confirm: "Confirm password", loginAction: "Sign in", registerAction: "Create account",
    forgotAction: "Send recovery link", google: "Continue with Google",
    or: "Or continue with email", noAccount: "Don't have an account?", hasAccount: "Already have an account?",
    create: "Create an account", signIn: "Sign in", forgotLink: "Forgot password?",
    backLogin: "Back to sign in", passwordHint: "At least 8 characters",
    show: "Show", hide: "Hide", required: "This field is required.",
    invalidEmail: "Enter a valid email address.", mismatch: "Passwords do not match.",
    localNotice: "The sign-in interface is ready, but authentication is not connected yet. You have not been signed in and no request was sent.",
    googleNotice: "Google sign-in will be available after the authentication provider is configured.",
    recoveryNotice: "The recovery form is ready to connect to the email and authentication service.",
    registerNotice: "The registration form is ready to connect to the authentication service.",
    loginSuccess: "You are now signed in.",
    registerSuccess: "Your account was created and you are signed in.",
    authFailed: "The request could not be completed. Check your details and try again.",
    duplicateEmail: "An account with this email already exists.",
    recoveryUnavailable: "Password recovery is not enabled yet. No email was sent.",
    brandLine: "Build. Create. Simulate.", sideTitle: "Turn your ideas into experiences.",
    sideText: "Create website prototypes, test interfaces, and share your ideas in one workspace.",
    secure: "One organized space for your projects", footer: "© 2026 ABODI MAIDAN. All rights reserved."
  }
};

export default function LoginPage() {
  const [language, setLanguage] = useState<Language>("ar");
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const t = copy[language];
  const rtl = language === "ar";

  function changeMode(next: Mode) {
    setMode(next);
    setNotice("");
    setError("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    if (mode === "register" && !name.trim()) return setError(t.required);
    if (!email.trim()) return setError(t.required);
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) return setError(t.invalidEmail);
    if (mode === "register" && password.length < 8) return setError(t.passwordHint);
    if (mode === "register" && password !== confirm) return setError(t.mismatch);
    if (mode === "forgot") return setNotice(t.recoveryUnavailable);

    setIsSubmitting(true);
    try {
      const response = await fetch(mode === "login" ? "/api/auth/login" : "/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mode === "login" ? { email, password } : { name, email, password }),
      });
      if (!response.ok) {
        setError(response.status === 409 ? t.duplicateEmail : t.authFailed);
        return;
      }
      setNotice(mode === "login" ? t.loginSuccess : t.registerSuccess);
      setPassword("");
      setConfirm("");
    } catch {
      setError(t.authFailed);
    } finally {
      setIsSubmitting(false);
    }
  }

  const title = mode === "login" ? t.login : mode === "register" ? t.register : t.forgot;
  const subtitle = mode === "login" ? t.loginSub : mode === "register" ? t.registerSub : t.forgotSub;

  return (
    <main dir={rtl ? "rtl" : "ltr"} lang={language} className="relative min-h-screen overflow-hidden bg-[#080d18] text-[#f4f7fb]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(80,133,201,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(80,133,201,.045)_1px,transparent_1px)] bg-size-[48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-64 left-1/2 h-[620px] w-[820px] -translate-x-1/2 rounded-full bg-[#147bff]/15 blur-[110px]" />

      <header className="relative z-10 mx-auto flex h-20 w-[min(1180px,calc(100%-40px))] items-center justify-between border-b border-white/10">
        <Link href="/" className="flex items-center gap-3" aria-label="ABODI MAIDAN">
          <span className="grid size-10 place-items-center rounded-xl bg-[#147bff] text-lg font-black text-white shadow-[0_0_30px_rgba(20,123,255,.3)]">م</span>
          <span><span className="block text-sm font-bold">ميدان عبودي</span><span dir="ltr" className="block text-[10px] tracking-[0.22em] text-slate-400">ABODI MAIDAN</span></span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/" className="hidden text-xs text-slate-400 transition hover:text-white sm:block">{t.back}</Link>
          <button type="button" onClick={() => { setLanguage(rtl ? "en" : "ar"); setNotice(""); setError(""); }} className="rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-blue-400/50 hover:text-white" aria-label="Change language">{rtl ? "EN" : "عربي"}</button>
        </div>
      </header>

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-145px)] w-[min(1180px,calc(100%-40px))] items-center gap-12 py-12 lg:grid-cols-[1fr_440px] lg:gap-20">
        <section className="hidden max-w-xl lg:block">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-xs text-blue-200"><span className="size-1.5 rounded-full bg-blue-400" />{t.eyebrow}</div>
          <h1 className="text-5xl leading-[1.3] font-black tracking-tight">{t.sideTitle.split(" ").slice(0, -2).join(" ")} <span className="bg-gradient-to-l from-[#65adff] via-[#2685ff] to-[#147bff] bg-clip-text text-transparent">{t.sideTitle.split(" ").slice(-2).join(" ")}</span></h1>
          <p className="mt-7 max-w-lg text-base leading-8 text-slate-400">{t.sideText}</p>
          <div className="mt-12 flex items-center gap-3 text-xs text-slate-500"><span className="grid size-9 place-items-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">✦</span>{t.secure}</div>
          <p dir="ltr" className="mt-16 text-xs font-semibold tracking-[0.25em] text-slate-600">{t.brandLine}</p>
        </section>

        <section className="mx-auto w-full max-w-[440px]">
          <div className="mb-7 lg:hidden">
            <p className="text-xs font-semibold tracking-widest text-blue-300">{t.eyebrow}</p>
            <h1 className="mt-3 text-2xl font-black">{t.sideTitle}</h1>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-[#0c1524]/90 p-6 shadow-[0_30px_100px_rgba(0,0,0,.35)] backdrop-blur-xl sm:p-9">
            <div className="mb-8">
              <div className="mb-5 grid size-12 place-items-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-xl text-blue-300">↗</div>
              <h2 className="text-2xl font-black">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{subtitle}</p>
            </div>

            {mode === "login" && <button type="button" onClick={() => setNotice(t.googleNotice)} className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3.5 text-sm font-semibold transition hover:border-white/20 hover:bg-white/[0.07]">
              <span className="grid size-5 place-items-center rounded-full bg-white text-xs font-black text-[#4285F4]">G</span>{t.google}
            </button>}

            {mode === "login" && <div className="my-6 flex items-center gap-3 text-[10px] text-slate-500"><span className="h-px flex-1 bg-white/10" />{t.or}<span className="h-px flex-1 bg-white/10" /></div>}

            <form onSubmit={submit} className="space-y-4" noValidate>
              {mode === "register" && <label className="block"><span className="mb-2 block text-xs font-semibold text-slate-300">{t.name}</span><input value={name} onChange={e => setName(e.target.value)} required autoComplete="name" className="w-full rounded-xl border border-white/10 bg-[#080f1c] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-600 focus:border-[#147bff] focus:ring-2 focus:ring-[#147bff]/15" placeholder={t.name} /></label>}
              <label className="block"><span className="mb-2 block text-xs font-semibold text-slate-300">{t.email}</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" className="w-full rounded-xl border border-white/10 bg-[#080f1c] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-600 focus:border-[#147bff] focus:ring-2 focus:ring-[#147bff]/15" placeholder="name@example.com" dir="ltr" /></label>
              {mode !== "forgot" && <label className="block"><span className="mb-2 block text-xs font-semibold text-slate-300">{t.password}</span><span className="relative block"><input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required minLength={mode === "register" ? 8 : undefined} autoComplete={mode === "login" ? "current-password" : "new-password"} className="w-full rounded-xl border border-white/10 bg-[#080f1c] px-4 py-3.5 pe-16 text-sm outline-none transition placeholder:text-slate-600 focus:border-[#147bff] focus:ring-2 focus:ring-[#147bff]/15" placeholder="••••••••" dir="ltr" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 end-3 text-[11px] font-semibold text-blue-300 hover:text-blue-200">{showPassword ? t.hide : t.show}</button></span></label>}
              {mode === "register" && <label className="block"><span className="mb-2 block text-xs font-semibold text-slate-300">{t.confirm}</span><input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required autoComplete="new-password" className="w-full rounded-xl border border-white/10 bg-[#080f1c] px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-600 focus:border-[#147bff] focus:ring-2 focus:ring-[#147bff]/15" placeholder="••••••••" dir="ltr" /></label>}
              {mode === "login" && <div className="flex justify-end"><button type="button" onClick={() => changeMode("forgot")} className="text-xs font-semibold text-blue-300 transition hover:text-blue-200">{t.forgotLink}</button></div>}
              {error && <p role="alert" className="rounded-lg border border-red-400/20 bg-red-400/10 px-3 py-2 text-xs text-red-200">{error}</p>}
              {notice && <p role="status" className="rounded-lg border border-blue-400/20 bg-blue-400/10 px-3 py-3 text-xs leading-6 text-blue-100">{notice}</p>}
              <button type="submit" className="w-full rounded-xl bg-[#147bff] px-4 py-3.5 text-sm font-bold text-white shadow-[0_10px_35px_rgba(20,123,255,.2)] transition hover:bg-[#328dff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 disabled:cursor-not-allowed disabled:opacity-60" disabled={isSubmitting}>{isSubmitting ? "..." : mode === "login" ? t.loginAction : mode === "register" ? t.registerAction : t.forgotAction}</button>
            </form>

            <div className="mt-7 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
              {mode === "login" && <>{t.noAccount} <button type="button" onClick={() => changeMode("register")} className="font-bold text-blue-300 hover:text-blue-200">{t.create}</button></>}
              {mode === "register" && <>{t.hasAccount} <button type="button" onClick={() => changeMode("login")} className="font-bold text-blue-300 hover:text-blue-200">{t.signIn}</button></>}
              {mode === "forgot" && <button type="button" onClick={() => changeMode("login")} className="font-bold text-blue-300 hover:text-blue-200">{t.backLogin}</button>}
            </div>
          </div>
          <p className="mt-6 text-center text-[10px] text-slate-600">{t.footer}</p>
        </section>
      </div>
    </main>
  );
}
