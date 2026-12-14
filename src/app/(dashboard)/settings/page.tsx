
"use client";

import * as React from "react";
import {
    Building2,
    Upload,
    Image as ImageIcon,
    X,
    Save,
} from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";

import { Button } from "@/components/common/buttons";
import { FormField } from "@/components/form";
import Image from "next/image";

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
    logo: z.instanceof(File).nullable(),
});

type InstituteFormValues = z.infer<typeof instituteSchema>;

const defaultValues: InstituteFormValues = {
    instituteName: "",
    eiin: "",
    location: "",
    email: "",
    phone: "",
    website: "",
    logo: null,
};

export default function InstituteSettingsPage() {
    const [logoPreview, setLogoPreview] = React.useState<string | null>(null);

    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const form = useForm<InstituteFormValues>({
        resolver: zodResolver(instituteSchema),
        defaultValues,
        mode: "onBlur",
    });

    const { handleSubmit, setValue, watch, formState: { isSubmitting } } = form;

    const logo = watch("logo");

    React.useEffect(() => {
        if (!logo) {
            setLogoPreview(null);
            return;
        }

        const preview = URL.createObjectURL(logo);
        setLogoPreview(preview);

        return () => URL.revokeObjectURL(preview);
    }, [logo]);

    const handleLogoChange = (
        event: React.ChangeEvent<HTMLInputElement>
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

                            {/* Logo Upload */}
                            <div className="space-y-3">
                                <div>
                                    <h3 className="text-foreground text-sm font-semibold">
                                        Institute Logo
                                    </h3>

                                    <p className="text-muted mt-1 text-xs">
                                        Upload your institution logo. PNG, JPG or SVG, maximum 2 MB.
                                    </p>
                                </div>

                                <div className="border-border bg-muted-background/20 flex flex-col gap-4 rounded-xl border border-dashed p-5 sm:flex-row sm:items-center">
                                    <div className="bg-card border-border flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border">
                                        {logoPreview ? (
                                            <Image
                                                src={logoPreview}
                                                alt="Institute logo preview"
                                                width={96}
                                                height={96}
                                                unoptimized
                                                className="size-full object-contain p-2"
                                            />
                                        ) : (
                                            <ImageIcon className="text-muted size-9" />
                                        )}
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/png,image/jpeg,image/jpg,image/svg+xml,image/webp"
                                            className="hidden"
                                            onChange={handleLogoChange}
                                        />

                                        <Button
                                            type="submit"
                                            size="sm"
                                            onClick={() => fileInputRef.current?.click()}
                                        >
                                            <Upload className="mr-2 size-4" />
                                            Upload Logo
                                        </Button>

                                        {logoPreview && (
                                            <Button
                                                type="reset"
                                                size="sm"
                                                onClick={handleRemoveLogo}
                                            >
                                                <X className="mr-2 size-4" />
                                                Remove
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="border-border border-t" />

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

                                    <div className="sm:col-span-2">
                                        <FormField<InstituteFormValues>
                                            name="location"
                                            label="Location / Address"
                                            autoComplete="street-address"
                                            placeholder="Enter institute address"
                                        />
                                    </div>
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
