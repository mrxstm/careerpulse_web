"use client";

import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";

import { LoginSchema } from "@/lib/schemas/login.schema";
import AuthHeader from "@/components/auth/AuthHeader";
import SocialButtons from "@/components/auth/SocialButtons";
import FormField from "@/components/ui/FormField";

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginSchema>({
    resolver: classValidatorResolver(LoginSchema),
    defaultValues: { email: "", password: "", remember: false },
  });

  const onSubmit = () => alert("Ready to send to backend");

  return (
    <>
      <AuthHeader
        title="Welcome back"
        subtitle={
            <>
            Enter your credentials to access your career roadmaps
            <br />
            and resume insights.
            </>
        }
        />
      <SocialButtons label="or continue with email" />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormField label="Email address" type="email" icon="/icons/email.svg"
          placeholder="you@company.com" error={errors.email?.message} {...register("email")} />
        <FormField label="Password" type="password" icon="/icons/key.svg"
          placeholder="••••••••••••" error={errors.password?.message} {...register("password")} />

        <div className="flex items-center justify-between text-[11px]">
          <label className="flex items-center gap-1 text-muted">
            <input type="checkbox" className="size-3 accent-accent" {...register("remember")} />
            Remember me for 30 days
          </label>
          <Link href="/forget-password" className="text-accent">Forgot password?</Link>
        </div>

        <button type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-2.5 font-bold text-[11px] text-[#0c0e12] hover:bg-white/90">
          Sign In to CareerPulse
          <Image src="/icons/arrow.svg" alt="" width={11} height={11} />
        </button>
      </form>

      <p className="mt-6 mb-2 text-center text-[10px] text-muted">
        Don&apos;t have an account? <Link href="/register" className="text-accent">Create an account</Link>
      </p>
    </>
  );
}