"use client";

import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";

import { RegisterSchema } from "@/lib/schemas/register.schema";
import AuthHeader from "@/components/auth/AuthHeader";
import SocialButtons from "@/components/auth/SocialButtons";
import FormField from "@/components/ui/FormField";

export default function RegisterForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterSchema>({
    resolver: classValidatorResolver(RegisterSchema),
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "", terms: false },
  });

  const onSubmit = () => alert("Ready to send to backend");

  return (
    <>
      <AuthHeader title="Create your account"
        subtitle="Join thousands of engineers accelerating their career roadmap with AI intelligence." />
      <SocialButtons label="or register with Email" />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-2.5">
        <FormField label="Full Name" placeholder="Elena Rostova"
          error={errors.fullName?.message} {...register("fullName")} />
        <FormField label="Email" type="email" placeholder="elena@dev.io"
          error={errors.email?.message} {...register("email")} />
        <FormField label="Password" type="password" placeholder="••••••••••••"
          error={errors.password?.message} {...register("password")} />
        <FormField label="Confirm Password" type="password" placeholder="••••••••••••"
          error={errors.confirmPassword?.message} {...register("confirmPassword")} />

        <div>
          <label className="flex items-center gap-2 text-[11px] text-muted">
            <input type="checkbox" className="size-3 accent-accent" {...register("terms")} />
            <span>
              I agree to CareerPulse <span className="text-accent">Terms of Service</span> and{" "}
              <span className="text-accent">Privacy Policy</span>
            </span>
          </label>
          {errors.terms && <p className="mt-1 text-[10px] text-red-400">{errors.terms.message}</p>}
        </div>

        <button type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#e2e2e8] py-2.5 text-[11px] font-bold text-[#0c0e12] hover:bg-white">
          Create CareerPulse Account
          <Image src="/icons/arrow.svg" alt="" width={11} height={11} />
        </button>
      </form>

      <p className="mt-3 text-center text-[10px] text-muted">
        Already have an account? <Link href="/login" className="text-accent underline">Sign in</Link>
      </p>
    </>
  );
}