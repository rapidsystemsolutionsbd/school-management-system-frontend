
"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import {
    Bell,
    Menu,
    ChevronDown,
    UserRound,
    LogOut,
    KeyRound,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";

import { RootState } from "@/lib/redux/store";
import { useAppDispatch } from "@/lib/redux/hooks";
import { useLogoutMutation, authApi } from "@/lib/api/authApi";
import { clearCredentials } from "@/lib/redux/slices/authSlice";
import { MyPasswordModal } from "@/features/access/components/account/MyPasswordModal";

interface HeaderProps {
    onMenuClick: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
    const user = useSelector((state: RootState) => state.auth.user);

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const [isPasswordOpen, setIsPasswordOpen] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    const dispatch = useAppDispatch();
    const router = useRouter();

    const [logout, { isLoading }] = useLogoutMutation();

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsDropdownOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Logout handler
    const handleLogout = async () => {
        try {
            await logout().unwrap();
        } catch (error) {
            console.error("Logout API failed:", error);
        } finally {
            dispatch(clearCredentials());
            dispatch(authApi.util.resetApiState());

            router.replace("/login");
        }
    };

    const initials = user?.fullName
        ?.split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((fullName) => fullName[0])
        .join("")
        .toUpperCase() || "AI";

    return (
        <header className="border-border bg-card sticky top-0 z-30 h-20 border-b shadow-sm">
            <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Left */}
                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onMenuClick}
                        aria-label="Open sidebar"
                        className="text-muted hover:bg-muted-background hover:text-foreground rounded-xl p-2.5 transition-colors lg:hidden"
                    >
                        <Menu className="size-5" />
                    </button>

                    <div className="hidden sm:block">
                        <p className="text-muted text-xs font-medium">
                            School Management System
                        </p>

                        <h1 className="text-foreground text-lg font-bold">
                            Dashboard
                        </h1>
                    </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-2">

                    {/* Notification */}
                    <button
                        type="button"
                        aria-label="Notifications"
                        className="text-muted hover:bg-muted-background hover:text-primary relative rounded-xl p-2.5 transition-colors"
                    >
                        <Bell className="size-5" />

                        <span className="bg-danger ring-card absolute top-2 right-2 size-2 rounded-full ring-2" />
                    </button>

                    <div className="bg-border mx-1 hidden h-8 w-px sm:block" />

                    {/* Profile Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                        <button
                            type="button"
                            onClick={() => setIsDropdownOpen((prev) => !prev)}
                            aria-expanded={isDropdownOpen}
                            aria-haspopup="true"
                            className="hover:bg-muted-background flex items-center gap-2 rounded-xl p-1.5 transition-colors sm:gap-3"
                        >
                            {/* Avatar */}
                            <div className="bg-primary text-primary-foreground flex size-10 items-center justify-center rounded-full text-xs font-bold shadow-sm">
                                {initials}
                            </div>

                            {/* User Info */}
                            <div className="hidden text-left lg:block">
                                <p className="text-foreground text-sm font-semibold">
                                    {user?.fullName || "Administrator"}
                                </p>

                                <p className="text-muted text-[11px]">
                                    {user?.email}
                                </p>
                            </div>

                            <ChevronDown
                                className={`text-muted hidden size-4 transition-transform lg:block ${isDropdownOpen ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {/* Dropdown Menu */}
                        {isDropdownOpen && (
                            <div className="bg-card border-border absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-xl border shadow-xl">

                                {/* User Details */}
                                <div className="border-border border-b p-4">
                                    <p className="text-foreground truncate text-sm font-semibold">
                                        {user?.fullName || "Administrator"}
                                    </p>

                                    <p className="text-muted mt-1 truncate text-xs">
                                        {user?.email}
                                    </p>

                                    <span className="bg-primary/10 text-primary mt-3 inline-flex rounded-md px-2.5 py-1 text-xs font-medium">
                                        {user?.role || "Admin"}
                                    </span>
                                </div>

                                {/* Menu Items */}
                                <div className="p-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsDropdownOpen(false);
                                            router.push("/profile");
                                        }}
                                        className="text-foreground hover:bg-muted-background flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors"
                                    >
                                        <UserRound className="text-muted size-4" />
                                        My Profile
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsDropdownOpen(false);
                                            setIsPasswordOpen(true);
                                        }}
                                        className="text-foreground hover:bg-muted-background flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors"
                                    >
                                        <KeyRound className="text-muted size-4" />
                                        My password
                                    </button>

                                    <div className="bg-border my-2 h-px" />

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        disabled={isLoading}
                                        className="text-danger hover:bg-danger/10 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <LogOut className="size-4" />

                                        {isLoading ? "Signing out..." : "Logout"}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {isPasswordOpen && <MyPasswordModal onClose={() => setIsPasswordOpen(false)} />}
        </header>
    );
}
