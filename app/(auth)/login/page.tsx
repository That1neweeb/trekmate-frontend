"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { LoginDto } from "@/components/auth/auth.dto";
import { validateDtoField } from "@/components/auth/validateDtoField";

export default function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginDto>();

    return (
        <main className="w-full max-w-[390px] px-8 py-8">
            <h1 className="mb-2 text-3xl font-jakarta font-bold text-[#0A2E5C]">
                Sign in to get started
            </h1>
            <p className="mb-6 text-sm text-gray-600">Continue your next adventure with TrekMate.</p>

            <form
                className="flex flex-col gap-2"
                onSubmit={handleSubmit(() => window.alert("Ready to send to backend"))}
                noValidate
            >
                <label htmlFor="email" className="text-sm font-bold text-gray-600">Email</label>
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
                            validateDtoField(LoginDto, "email", values),
                    })}
                />
                {errors.email && <p id="email-error" className="text-sm text-red-600">{errors.email.message}</p>}

                <label htmlFor="password" className="mt-3 text-sm font-bold text-gray-600">Password</label>
                <input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    placeholder="Enter your password"
                    className="box-border h-11 w-full rounded-xl border border-blue-200 bg-blue-50 px-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    {...register("password", {
                        validate: (_, values) =>
                            validateDtoField(LoginDto, "password", values),
                    })}
                />
                {errors.password && <p id="password-error" className="text-sm text-red-600">{errors.password.message}</p>}

                <div className="mt-1 flex justify-end">
                    <Link href="/forgot-password" className="text-sm font-medium text-blue-700 hover:text-blue-900 hover:underline">
                        Forgot password?
                    </Link>
                </div>
                <button type="submit" className="mt-3 h-11 rounded-3xl bg-green-600 font-semibold text-white transition-colors hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2">
                    Sign In
                </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-700">
                Don&apos;t have an account?{" "}
                <Link href="/register" className="font-semibold text-blue-700 hover:text-blue-900 hover:underline">
                    Register
                </Link>
            </p>
        </main>
    );
}
