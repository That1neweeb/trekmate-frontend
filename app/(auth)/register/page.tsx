"use client";

import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import PasswordStrength from "@/components/auth/PasswordStrength";
import { getPasswordStrength } from "@/components/auth/passwordStrength";
import { RegisterDto } from "@/components/auth/auth.dto";
import { validateDtoField } from "@/components/auth/validateDtoField";

export default function RegisterPage() {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<RegisterDto>();
    const password = useWatch({ control, name: "password", defaultValue: "" });
    const passwordStrength = getPasswordStrength(password);

    return (
        <main className="w-full max-w-[390px] px-8 py-8">
            <h1 className="mb-2 text-3xl font-jakarta font-bold text-[#0A2E5C]">
                Begin your journey
            </h1>
            <p className="mb-5 text-sm text-gray-600">Create an account to find your next trek.</p>

            <form
                className="flex flex-col gap-2"
                onSubmit={handleSubmit(() => window.alert("Ready to send to backend"))}
                noValidate
            >
                <label htmlFor="username" className="text-sm font-bold text-gray-600">Username</label>
                <input
                    id="username"
                    autoComplete="username"
                    aria-invalid={Boolean(errors.username)}
                    aria-describedby={errors.username ? "username-error" : undefined}
                    placeholder="Choose a username"
                    className="box-border h-11 w-full rounded-xl border border-blue-200 bg-blue-50 px-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    {...register("username", {
                        validate: (_, values) =>
                            validateDtoField(RegisterDto, "username", values),
                    })}
                />
                {errors.username && <p id="username-error" className="text-sm text-red-600">{errors.username.message}</p>}

                <label htmlFor="email" className="mt-2 text-sm font-bold text-gray-600">Email</label>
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
                            validateDtoField(RegisterDto, "email", values),
                    })}
                />
                {errors.email && <p id="email-error" className="text-sm text-red-600">{errors.email.message}</p>}

                <label htmlFor="password" className="mt-2 text-sm font-bold text-gray-600">Password</label>
                <input
                    id="password"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                    placeholder="Create a password"
                    className="box-border h-11 w-full rounded-xl border border-blue-200 bg-blue-50 px-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    {...register("password", {
                        deps: ["confirmPassword"],
                        validate: (_, values) =>
                            validateDtoField(RegisterDto, "password", values),
                    })}
                />
                {errors.password && <p id="password-error" className="text-sm text-red-600">{errors.password.message}</p>}
                <PasswordStrength strength={passwordStrength} />

                <label htmlFor="confirmPassword" className="mt-2 text-sm font-bold text-gray-600">Confirm password</label>
                <input
                    id="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined}
                    placeholder="Confirm your password"
                    className="box-border h-11 w-full rounded-xl border border-blue-200 bg-blue-50 px-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    {...register("confirmPassword", {
                        validate: (_, values) =>
                            validateDtoField(RegisterDto, "confirmPassword", values),
                    })}
                />
                {errors.confirmPassword && <p id="confirm-password-error" className="text-sm text-red-600">{errors.confirmPassword.message}</p>}

                <button type="submit" className="mt-3 h-11 rounded-3xl bg-green-600 font-semibold text-white transition-colors hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2">
                    Create account
                </button>
            </form>

            <p className="mt-5 text-center text-sm text-gray-700">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-blue-700 hover:text-blue-900 hover:underline">
                    Sign in
                </Link>
            </p>
        </main>
    );
}
