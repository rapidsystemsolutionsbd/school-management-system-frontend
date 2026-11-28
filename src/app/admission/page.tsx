
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";

import { Button } from "@/components/common/buttons";
import { useVerifyAdmissionMutation } from "@/lib/api/admissionApi";

export default function AdmissionVerification() {
    const router = useRouter();

    const [brn, setbrn] = useState("");
    const [dob, setdob] = useState("");
    const [error, setError] = useState(false);

    const [verifyAdmission, { isLoading }] =
        useVerifyAdmissionMutation();

    const handleVerify = async () => {
        setError(false);

        // Required validation
        if (!brn || !dob) {
            setError(true);
            alert("0000")
            return;
        }

        // BRN must contain exactly 17 digits
        if (!/^\d{17}$/.test(brn)) {
            setError(true);
            alert("1111")
            return;
        }

        // Extract year from BRN and DOB
        const brnYear = brn.substring(0, 4);
        const dobYear = dob.substring(0, 4);

        // BRN year and DOB year must match
        if (brnYear !== dobYear) {
            setError(true);
            return;
        }

        try {
            const response = await verifyAdmission({
                brn: Number(brn),
                dob: new Date(dob).toISOString().split("T")[0],
            }).unwrap();
            console.log(response)
            const { isExisting } = response;

            if (isExisting) {
                router.push("/admission/documents");
            } else {
                sessionStorage.setItem(
                    "admissionVerification",
                    JSON.stringify({
                        brn,
                        dob,
                    })
                );

                router.push("/admission/form");
            }
        } catch (err) {
            const apiError = err as {
                data?: {
                    message?: string;
                };
            };
            console.log(err)
            setError(true);
        }
    };

    return (
        <div className="mx-auto max-w-xl">
            <div className="mb-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <ShieldCheck size={28} />
                </div>

                <h1 className="text-2xl font-bold tracking-tight">
                    Student Admission
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                    Verify your information to continue your admission application.
                </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleVerify();
                    }}
                    className="space-y-5"
                >
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Birth Registration Number
                            <span className="ml-1 text-destructive">*</span>
                        </label>

                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={17}
                            value={brn}
                            onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, "");

                                setbrn(value);
                                setError(false);
                            }}
                            placeholder="Enter 17 digit BRN"
                            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />

                        <p className="text-xs text-muted-foreground">
                            {brn.length}/17 digits
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Date of Birth
                            <span className="ml-1 text-destructive">*</span>
                        </label>

                        <input
                            type="date"
                            value={dob}
                            onChange={(e) => {
                                setdob(e.target.value);
                                setError(false);
                            }}
                            className="h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                        />
                    </div>

                    {error && (
                        <p className="mt-2 text-sm text-red-600">
                            Please provide the correct information.
                        </p>
                    )}

                    <Button
                        type="submit"
                        loading={isLoading}
                        loadingText="Verifying..."
                    >
                        Verify & Continue
                    </Button>
                </form>
            </div>

            <p className="mt-5 text-center text-xs text-muted-foreground">
                Your BRN and Date of Birth are required to access your admission application.
            </p>
        </div>
    );
}
