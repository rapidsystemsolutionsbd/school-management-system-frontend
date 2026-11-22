"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useGetMeQuery } from "@/lib/api/authApi";
import { useAppDispatch } from "@/lib/redux/hooks";
import {
    setCredentials,
    clearCredentials,
} from "@/lib/redux/slices/authSlice";

import { PreLoader } from "@/components/common/PreLoader";

const PUBLIC_ROUTES = ["/login", "/admission"];

export function AuthProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const dispatch = useAppDispatch();

    const isPublicRoute = PUBLIC_ROUTES.some(
        (route) =>
            pathname === route || pathname.startsWith(`${route}/`)
    );

    const isLoginPage = pathname === "/login";

    const {
        data,
        isLoading,
        isError,
        isSuccess,
    } = useGetMeQuery();

    useEffect(() => {
        if (isSuccess && data) {
            dispatch(setCredentials(data.user));

            if (isLoginPage) {
                router.replace("/dashboard");
            }
        }
    }, [isSuccess, data, isLoginPage, dispatch, router]);

    useEffect(() => {
        if (isError) {
            dispatch(clearCredentials());

            if (!isPublicRoute) {
                router.replace("/login");
            }
        }
    }, [isError, isPublicRoute, dispatch, router]);

    // Public pages should not wait for authentication
    if (isPublicRoute) {
        return <>{children}</>;
    }

    if (isLoading) {
        return <PreLoader message="Checking authentication..." />;
    }

    if (isError) {
        return <PreLoader message="Redirecting to login..." />;
    }

    return <>{children}</>;
}