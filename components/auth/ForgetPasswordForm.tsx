"use client";

import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";

import { ForgetPasswordSchema } from "@/lib/schemas/forget-password.schema";
import AuthHeader from "@/components/auth/AuthHeader";
import FormField from "@/components/ui/FormField";

export default function ForgetPasswordForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<ForgetPasswordSchema>({
    resolver: classValidatorResolver(ForgetPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = () => alert("Ready to send to backend");

  return (
    <>
      <AuthHeader title="Forgot your password?"
        subtitle="Enter your account email and we'll send you a link to reset it." />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-5 space-y-3">
        <FormField label="Email address" type="email" icon="/icons/email.svg"
          placeholder="you@company.com" error={errors.email?.message} {...register("email")} />

        <button type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-white py-2.5 text-[11px] font-bold text-[#0c0e12] hover:bg-white/90">
          Send Reset Link
          <Image src="/icons/arrow.svg" alt="" width={11} height={11} />
        </button>
      </form>

      <p className="mt-4 mb-2 text-center text-[10px] text-muted">
        Remembered it? <Link href="/login" className="text-accent">Back to sign in</Link>
      </p>
    </>
  );
}