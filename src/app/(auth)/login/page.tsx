"use client";

import { useForm } from "react-hook-form";

import { Button } from "@/components/common/buttons";
import {
    Form,
    FormCheckbox,
    FormField,
} from "@/components/form";

interface LoginFormValues {
    email: string;
    password: string;
    remember: boolean;
}

export default function LoginPage() {
    const form = useForm<LoginFormValues>({
        defaultValues: {
            email: "",
            password: "",
            remember: false,
        },
    });

    const onSubmit = (data: LoginFormValues) => {
        console.log("Login data:", data);

        // Later:
        // RTK Query login mutation
    };

    return (
        <main
            className="
                relative
                flex
                min-h-screen
                items-center
                justify-center
                overflow-hidden
                bg-background
                px-4
                py-8
            "
        >
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Top Left */}
                <div
                    className="
                        absolute
                        -left-40
                        -top-40
                        h-96
                        w-96
                        rounded-full
                        bg-primary/20
                        blur-3xl
                    "
                />

                {/* Bottom Right */}
                <div
                    className="
                        absolute
                        -bottom-40
                        -right-40
                        h-96
                        w-96
                        rounded-full
                        bg-primary/15
                        blur-3xl
                    "
                />

                {/* Center */}
                <div
                    className="
                        absolute
                        left-1/2
                        top-1/2
                        h-[500px]
                        w-[500px]
                        -translate-x-1/2
                        -translate-y-1/2
                        rounded-full
                        bg-primary/10
                        blur-3xl
                    "
                />

                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-foreground/5" />
            </div>

            {/* Login Card */}
            <div className="relative z-10 w-full max-w-md">
                <div
                    className="
                        rounded-3xl
                        border
                        border-border/60
                        bg-card/40
                        p-6
                        shadow-2xl
                        shadow-foreground/10
                        backdrop-blur-2xl
                        sm:p-8
                    "
                >
                    {/* Logo */}
                    <div className="mb-6 flex justify-center">
                        <div
                            className="
                                flex
                                h-16
                                w-16
                                items-center
                                justify-center
                                rounded-2xl
                                bg-primary
                                text-xl
                                font-bold
                                text-white
                                shadow-lg
                                shadow-primary/30
                            "
                        >
                            SM
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-bold text-foreground">
                            Welcome Back
                        </h1>

                        <p className="mt-2 text-sm text-muted">
                            Sign in to access your dashboard
                        </p>
                    </div>

                    <Form
                        form={form}
                        onSubmit={onSubmit}
                        className="space-y-5"
                    >
                        <FormField<LoginFormValues>
                            name="email"
                            label="Email Address"
                            type="email"
                            autoComplete="email"
                            required
                        />

                        <FormField<LoginFormValues>
                            name="password"
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            required
                        />

                        <div className="flex items-center justify-between gap-4">
                            <FormCheckbox<LoginFormValues>
                                name="remember"
                                label="Remember me"
                            />

                            <button
                                type="button"
                                className="
                                    cursor-pointer
                                    text-sm
                                    font-medium
                                    text-primary
                                    transition-colors
                                    hover:text-primary-hover
                                "
                            >
                                Forgot password?
                            </button>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                        >
                            Sign In
                        </Button>
                    </Form>

                    <p className="mt-7 text-center text-xs text-muted">
                        © {new Date().getFullYear()} School Management System
                    </p>
                </div>
            </div>
        </main>
    );
}