"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { ForgotPasswordDto } from "@/components/auth/auth.dto";
import { validateDtoField } from "@/components/auth/validateDtoField";

export default function ForgotPasswordPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordDto>();

    return (
        <main className="w-full max-w-[390px] px-8 py-8">
            <h1 className="mb-2 text-3xl font-jakarta font-bold text-[#0A2E5C]">Reset your password</h1>
            <p className="mb-6 text-sm leading-6 text-gray-600">
                Enter the email address linked to your account and we&apos;ll help you get back on the trail.
            </p>

            <form
                className="flex flex-col gap-2"
                onSubmit={handleSubmit(() => window.alert("Ready to send to backend"))}
                noValidate
            >
                <label htmlFor="email" className="text-sm font-bold text-gray-600">
                    Email
                </label>
                <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="Enter your email"
                    className="box-border h-11 w-full rounded-xl border border-blue-200 bg-blue-50 px-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    {...register("email", {
                        validate: (_, values) =>
                            validateDtoField(ForgotPasswordDto, "email", values),
                    })}
                />
                {errors.email && (
                    <p id="email-error" className="text-sm text-red-600">
                        {errors.email.message}
                    </p>
                )}

                <button
                    type="submit"
                    className="mt-4 h-11 rounded-3xl bg-green-600 font-semibold text-white transition-colors hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2"
                >
                    Send reset link
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-700">
                Remembered your password?{" "}
                <Link href="/login" className="font-semibold text-blue-700 hover:text-blue-900 hover:underline">
                    Back to sign in
                </Link>
            </p>
        </main>
    );
}
