
"use client";

import {
    Building2,
    Save,
} from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import { FormField } from "@/components/form";
import ImageUpload from "@/components/common/upload/ImageUpload";
import { useGetTenantByIdQuery } from "@/lib/api/tenantApi";
import { useAppSelector } from "@/lib/redux/hooks";
import { ITenant } from "../tenants/tenant.types";
import { ChangeEvent, useEffect, useRef, useState } from "react";

const instituteSchema = z.object({
    instituteName: z.string().trim().max(150, "Maximum 150 characters allowed."),
    eiin: z.string().trim().max(20, "Maximum 20 characters allowed."),
    location: z.string().trim().max(250, "Maximum 250 characters allowed."),
    email: z.string().trim().refine(
        (value) => !value || z.string().email().safeParse(value).success,
        "Enter a valid email address."
    ),
    phone: z.string().trim().max(20, "Maximum 20 characters allowed."),
    website: z.string().trim().refine(
        (value) =>
            !value ||
            z.string().url().safeParse(value).success,
        "Enter a valid website URL."
    ),
    instituteHeadName: z.string().trim().max(150, "Maximum 150 characters allowed."),
    logo: z.instanceof(File).nullable(),
    instituteHeadSignature: z.instanceof(File).nullable(),
});

type InstituteFormValues = z.infer<typeof instituteSchema>;

const defaultValues: InstituteFormValues = {
    instituteName: "",
    eiin: "",
    location: "",
    email: "",
    phone: "",
    website: "",
    instituteHeadName: "",
    logo: null,
    instituteHeadSignature: null,
};

export default function InstituteSettingsPage() {
    const [logoPreview, setLogoPreview] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<InstituteFormValues>({
        resolver: zodResolver(instituteSchema),
        defaultValues,
        mode: "onBlur",
    });
    const user = useAppSelector((state) => state.auth.user);
    // const subdomain = user?.subdomain || "0d8d0102-b49e-4ff5-956e-7f6225510b2e"
    const subdomain = "0d8d0102-b49e-4ff5-956e-7f6225510b2e"
    const { data: tenantData } = useGetTenantByIdQuery(subdomain)

    const tenant = tenantData?.items as ITenant;

    const { handleSubmit, setValue, watch, formState: { isSubmitting }, reset } = form;

    useEffect(() => {
        if (!tenant) return;

        reset({
            instituteName: tenant.name ?? "",
            eiin: tenant.eiin ?? "",
            location: tenant.location ?? "",
            email: tenant.email ?? "",
            phone: tenant.phone ?? "",
            website: tenant.website ?? "",
            instituteHeadName: tenant.instituteHeadName ?? "",
            logo: null,
            instituteHeadSignature: null,
        });

        setLogoPreview(tenant.logo ?? null);
        setSignaturePreview(tenant.instituteHeadSign ?? null);
    }, [tenant, reset]);


    const logo = watch("logo");

    useEffect(() => {
        if (!logo) {
            setLogoPreview(null);
            return;
        }

        const preview = URL.createObjectURL(logo);
        setLogoPreview(preview);

        return () => URL.revokeObjectURL(preview);
    }, [logo]);

    const handleLogoChange = (
        event: ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image.");
            event.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            toast.error("Logo size cannot exceed 2 MB.");
            event.target.value = "";
            return;
        }

        setValue("logo", file, {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    const handleRemoveLogo = () => {
        setValue("logo", null, {
            shouldValidate: true,
            shouldDirty: true,
        });

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const [signaturePreview, setSignaturePreview] = useState<string | null>(null);

    const signatureInputRef = useRef<HTMLInputElement>(null);

    const signature = watch("instituteHeadSignature");

    useEffect(() => {
        if (!signature) {
            setSignaturePreview(null);
            return;
        }

        const preview = URL.createObjectURL(signature);
        setSignaturePreview(preview);

        return () => URL.revokeObjectURL(preview);
    }, [signature]);

    const handleSignatureChange = (
        event: ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid signature image.");
            event.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            toast.error("Signature image cannot exceed 2 MB.");
            event.target.value = "";
            return;
        }

        setValue("instituteHeadSignature", file, {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    const handleRemoveSignature = () => {
        setValue("instituteHeadSignature", null, {
            shouldValidate: true,
            shouldDirty: true,
        });

        if (signatureInputRef.current) {
            signatureInputRef.current.value = "";
        }
    };

    const handleFormSubmit = async (values: InstituteFormValues) => {
        try {
            const formData = new FormData();

            formData.append("instituteName", values.instituteName);
            formData.append("eiin", values.eiin);
            formData.append("location", values.location);
            formData.append("email", values.email);
            formData.append("phone", values.phone);
            formData.append("website", values.website);

            if (values.logo) {
                formData.append("logo", values.logo);
            }

            // TODO: Connect your RTK Query mutation here.
            // await updateInstituteSettings(formData).unwrap();

            console.log("Institute Settings:", values);

            toast.success("Institute settings saved successfully.");
        } catch {
            toast.error("Failed to save institute settings.");
        }
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-xl">
                        <Building2 className="size-5" />
                    </div>

                    <div>
                        <h1 className="text-foreground text-2xl font-bold tracking-tight">
                            Institute Settings
                        </h1>

                        <p className="text-muted mt-1 text-sm">
                            Manage your institution&apos;s basic information and branding.
                        </p>
                    </div>
                </div>
            </div>

            <FormProvider {...form}>
                <form onSubmit={handleSubmit(handleFormSubmit)}>
                    <div className="border-border bg-card overflow-hidden rounded-2xl border shadow-sm">

                        <div className="space-y-7 p-5 sm:p-6">

                            {/* Institute Details */}
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-foreground text-sm font-semibold">
                                        Institute Details
                                    </h3>

                                    <p className="text-muted mt-1 text-xs">
                                        Enter your institution&apos;s official details.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <FormField<InstituteFormValues>
                                        name="instituteName"
                                        label="Institute Name"
                                        autoComplete="organization"
                                        placeholder="Enter institute name"
                                    />

                                    <FormField<InstituteFormValues>
                                        name="eiin"
                                        label="EIIN"
                                        autoComplete="off"
                                        placeholder="Enter EIIN number"
                                    />


                                    <FormField<InstituteFormValues>
                                        name="location"
                                        label="Location / Address"
                                        autoComplete="street-address"
                                        placeholder="Enter institute address"
                                    />
                                    <FormField<InstituteFormValues>
                                        name="instituteHeadName"
                                        label="Institute Head Name"
                                        placeholder="Enter institute head name"
                                        autoComplete="name"
                                    />
                                </div>
                            </div>

                            <div className="border-border border-t" />

                            {/* Contact Information */}
                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-foreground text-sm font-semibold">
                                        Contact Information
                                    </h3>

                                    <p className="text-muted mt-1 text-xs">
                                        Contact details for your institution.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <FormField<InstituteFormValues>
                                        name="email"
                                        label="Email Address"
                                        autoComplete="email"
                                        placeholder="example@institute.edu.bd"
                                    />

                                    <FormField<InstituteFormValues>
                                        name="phone"
                                        label="Phone Number"
                                        autoComplete="tel"
                                        placeholder="+880 1XXXXXXXXX"
                                    />

                                    <div className="sm:col-span-2">
                                        <FormField<InstituteFormValues>
                                            name="website"
                                            label="Website"
                                            autoComplete="url"
                                            placeholder="https://www.example.com"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="border-border border-t" />

                            {/* Branding & Authorization */}
                            <section className="space-y-4">
                                <div>
                                    <h3 className="text-foreground text-sm font-semibold">
                                        Branding & Authorization
                                    </h3>
                                    <p className="text-muted mt-1 text-xs">
                                        Manage your institute logo and authorized signature.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                                    <ImageUpload
                                        label="Institute Logo"
                                        description="PNG, JPG or WEBP. Maximum 2 MB."
                                        preview={logoPreview}
                                        inputRef={fileInputRef}
                                        onChange={handleLogoChange}
                                        onRemove={handleRemoveLogo}
                                        accept="image/png,image/jpeg,image/webp"
                                        aspect="square"
                                    />

                                    <ImageUpload
                                        label="Institute Head Signature"
                                        description="Upload a clear scanned signature. Maximum 2 MB."
                                        preview={signaturePreview}
                                        inputRef={signatureInputRef}
                                        onChange={handleSignatureChange}
                                        onRemove={handleRemoveSignature}
                                        accept="image/png,image/jpeg,image/webp"
                                        aspect="landscape"
                                    />
                                </div>
                            </section>
                        </div>

                        {/* Footer */}
                        <div className="border-border bg-muted-background/30 flex flex-col-reverse gap-3 border-t p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">


                            <div className="flex justify-end gap-3">

                                <Button
                                    type="submit"
                                    size="md"
                                    disabled={isSubmitting}
                                >
                                    <Save className="mr-2 size-4" />
                                    {isSubmitting ? "Saving..." : "Save Changes"}
                                </Button>
                            </div>
                        </div>
                    </div>
                </form>
            </FormProvider>
        </div>
    );
}
