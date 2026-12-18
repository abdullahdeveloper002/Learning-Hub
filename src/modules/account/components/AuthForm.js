"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import GoogleButton from "@/modules/account/components/GoogleButton";
import { logIn, signUp } from "@/modules/account/lib/account";
import { authHref } from "@/modules/account/lib/return-path";
import { Button } from "@/shared/components/ui/button";

const INPUT =
  "h-(--h-md) w-full rounded-(--radius-control) border border-border bg-surface px-3 text-base text-foreground placeholder:text-fg-faint hover:border-border-strong focus:border-brand focus:outline-none aria-invalid:border-danger sm:text-sm";
const LABEL = "text-sm font-medium text-foreground";

// Which box an answer from the server is about (errors not listed are about none).
const FIELD = { name: "name", email: "email", taken: "email", password: "password", common: "password", wrong: "password" };

// The log in and create account form (`mode`: "login" or "signup"). Afterwards
// it opens `from`, the page you came from. `google` adds "Continue with Google";
// `problem` is a message to start with (a log in with Google that did not work).
export default function AuthForm({ mode, from, google = false, problem = null }) {
  const t = useTranslations("account");
  const router = useRouter();
  const signup = mode === "signup";
  const formRef = useRef(null);
  const [error, setError] = useState(problem ? { code: problem } : null); // { code, field }
  const [pending, setPending] = useState(false);
  const [visible, setVisible] = useState(false);

  // Says what is wrong, and puts the cursor in the box to change.
  function fail(code, field) {
    setError({ code, field });
    if (field) formRef.current.elements[field].focus();
  }

  async function submit(event) {
    event.preventDefault();
    const wrong = [...formRef.current.elements].find((input) => input.name && !input.validity.valid);
    if (wrong) return fail(wrong.name === "password" && !signup ? "invalid" : wrong.name, wrong.name);

    const form = new FormData(formRef.current);
    setPending(true);
    setError(null);
    const details = { name: form.get("name"), email: form.get("email"), password: form.get("password") };
    const result = await (signup ? signUp(details) : logIn(details));
    if (result.error) {
      setPending(false);
      return fail(result.error, FIELD[result.error]);
    }
    router.replace(from);
    router.refresh();
  }

  const field = (name) => ({
    id: name,
    name,
    required: true,
    "aria-invalid": error?.field === name || undefined,
    "aria-describedby": error?.field === name ? "form-error" : name === "password" && signup ? "password-hint" : undefined,
  });

  return (
    <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-6 sm:p-8">
      <h1 className="text-xl font-semibold tracking-tight text-foreground">{t(signup ? "signupTitle" : "loginTitle")}</h1>
      <p className="mt-1.5 text-sm text-fg-muted">{t(signup ? "signupText" : "loginText")}</p>

      <form ref={formRef} onSubmit={submit} onChange={() => setError(null)} className="mt-6 flex flex-col gap-4" noValidate>
        {signup && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className={LABEL}>
              {t("name")}
            </label>
            <input {...field("name")} type="text" autoComplete="name" maxLength={60} className={INPUT} />
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className={LABEL}>
            {t("email")}
          </label>
          <input {...field("email")} type="email" inputMode="email" autoComplete="email" className={INPUT} dir="ltr" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="password" className={LABEL}>
            {t("password")}
          </label>
          <div dir="ltr" className="relative">
            <input
              {...field("password")}
              type={visible ? "text" : "password"}
              autoComplete={signup ? "new-password" : "current-password"}
              minLength={signup ? 8 : undefined}
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              className={`${INPUT} pr-11`}
            />
            <button
              type="button"
              aria-label={t(visible ? "hidePassword" : "showPassword")}
              onClick={() => setVisible(!visible)}
              className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-(--radius-control) text-fg-subtle transition-colors hover:text-foreground [&_svg]:size-4"
            >
              {visible ? <EyeOff /> : <Eye />}
            </button>
          </div>
          {signup && (
            <p id="password-hint" className="text-xs text-fg-subtle">
              {t("passwordHint")}
            </p>
          )}
        </div>

        {error && (
          <p id="form-error" role="alert" className="rounded-(--radius-control) border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {t(`errors.${error.code}`)}
          </p>
        )}

        <Button type="submit" variant="primary" size="lg" disabled={pending}>
          {pending ? t("working") : t(signup ? "signup" : "login")}
        </Button>
      </form>

      {google && (
        <>
          <p className="my-4 flex items-center gap-3 text-xs text-fg-subtle before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
            {t("or")}
          </p>
          <GoogleButton from={from} label={t("google")} />
        </>
      )}

      <p className="mt-5 text-center text-sm text-fg-muted">
        {t(signup ? "haveAccount" : "noAccount")}{" "}
        <Link href={authHref(signup ? "/login" : "/signup", from)} className="font-medium text-brand-fg hover:underline">
          {t(signup ? "login" : "signup")}
        </Link>
      </p>
      {signup && (
        <p className="mt-2 text-center text-xs text-fg-subtle">
          <Link href="/privacy" className="hover:text-foreground">
            {t("privacy")}
          </Link>
        </p>
      )}
    </div>
  );
}
