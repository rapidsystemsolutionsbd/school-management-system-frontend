
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/common/buttons";
import { Form, FormCheckbox, FormField } from "@/components/form";
import { ILoginRequest } from "@/features/auth/auth.types";
import { useLoginMutation } from "@/lib/api/authApi";
import { useAppDispatch } from "@/lib/redux/hooks";
import { setCredentials } from "@/lib/redux/slices/authSlice";

export default function LoginPage() {
    const [login, { isLoading }] = useLoginMutation();
    const [showPassword, setShowPassword] = useState(false);

    const dispatch = useAppDispatch();
    const router = useRouter();

    const form = useForm<ILoginRequest>({
        defaultValues: {
            email: "",
            password: "",
            remember: false,
        },
    });

    const onSubmit = async (values: ILoginRequest) => {
        try {
            const response = await login(values).unwrap();
            console.log({ response })
            dispatch(setCredentials(response.items.user));
            router.replace("/");
        } catch (error) {
            console.error("Login failed:", error);
        }
    };

    return (
        <main className="bg-background relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8">
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="bg-primary/20 absolute -top-40 -left-40 h-96 w-96 rounded-full blur-3xl" />
                <div className="bg-primary/15 absolute -right-40 -bottom-40 h-96 w-96 rounded-full blur-3xl" />
                <div className="bg-primary/10 absolute top-1/2 left-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />
                <div className="bg-foreground/5 absolute inset-0" />
            </div>

            {/* Login Card */}
            <div className="relative z-10 w-full max-w-md">
                <div className="border-border/60 bg-card/40 shadow-foreground/10 rounded-3xl border p-6 shadow-2xl backdrop-blur-2xl sm:p-8">
                    {/* Logo */}
                    <div className="mb-6 flex justify-center">
                        <div className="bg-primary shadow-primary/30 flex h-16 w-16 items-center justify-center rounded-2xl text-xl font-bold text-white shadow-lg">
                            SM
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="mb-8 text-center">
                        <h1 className="text-foreground text-3xl font-bold">
                            Welcome Back
                        </h1>
                        <p className="text-muted mt-2 text-sm">
                            Sign in to access your dashboard
                        </p>
                    </div>

                    <Form form={form} onSubmit={onSubmit} className="space-y-5">
                        <FormField<ILoginRequest>
                            name="email"
                            label="Email Address"
                            type="email"
                            autoComplete="email"
                            required
                        />

                        {/* Password with visibility toggle */}
                        <div className="relative">
                            <FormField<ILoginRequest>
                                name="password"
                                label="Password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="text-muted hover:text-foreground absolute right-3 top-3.5 flex items-center justify-center transition-colors"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                tabIndex={-1}
                            >
                                {showPassword ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                            <FormCheckbox<ILoginRequest>
                                name="remember"
                                label="Remember me"
                            />

                            <button
                                type="button"
                                className="text-primary hover:text-primary-hover cursor-pointer text-sm font-medium transition-colors"
                            >
                                Forgot password?
                            </button>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={isLoading}
                        >
                            {isLoading ? "Signing in..." : "Sign In"}
                        </Button>
                    </Form>

                    <p className="text-muted mt-7 text-center text-xs">
                        © {new Date().getFullYear()} School Management System
                    </p>
                </div>
            </div>
        </main>
    );
}
