"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, Save } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { z } from "zod";

import { Button } from "@/components/common/buttons";
import { Skeleton } from "@/components/common/ui/Skeleton";
import { ErrorState } from "@/components/common/ui/States";
import ImageUpload from "@/components/common/upload/ImageUpload";
import { FormField } from "@/components/form";
import { showFormError } from "@/features/access/formErrors";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { apiFileUrl, type ISchoolProfile, type ISchoolProfileForm, type SchoolImage, useGetSchoolQuery, useUpdateSchoolMutation, useUploadSchoolImageMutation } from "@/lib/api/schoolApi";

const text = (max: number) => z.string().trim().max(max, `Maximum ${max} characters allowed.`);

const instituteSchema = z.object({
    name: text(200).min(1, "Institute name is required."),
    eiin: text(20),
    location: text(300),
    instituteHeadName: text(200),
    email: text(256).refine((value) => !value || z.string().email().safeParse(value).success, "Enter a valid email address."),
    phone: text(30),
    website: text(200).refine((value) => !value || z.string().url().safeParse(value).success, "Enter a valid website URL."),
});

const FIELDS = ["name", "eiin", "location", "instituteHeadName", "email", "phone", "website"] as const;

const IMAGE_TYPES = ["image/jpeg", "image/png"];

const toForm = (school: ISchoolProfile) => Object.fromEntries(FIELDS.map((field) => [field, school[field] ?? ""])) as unknown as ISchoolProfileForm;

/** A picked image that is not uploaded yet, with the saved one shown until then. */
function useImagePick(saved: string | null | undefined, label: string) {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => () => {
        if (preview) URL.revokeObjectURL(preview);
    }, [preview]);

    const clear = () => {
        setFile(null);
        setPreview(null);
        if (inputRef.current) inputRef.current.value = "";
    };

    const onChange = (event: ChangeEvent<HTMLInputElement>) => {
        const picked = event.target.files?.[0];

        if (!picked) return;

        if (!IMAGE_TYPES.includes(picked.type) || picked.size > 2 * 1024 * 1024) {
            toast.error(`${label} must be a JPG or PNG of at most 2 MB.`);
            event.target.value = "";
            return;
        }

        setFile(picked);
        setPreview(URL.createObjectURL(picked));
    };

    return { file, clear, field: { inputRef, onChange, preview: preview ?? apiFileUrl(saved), onRemove: file ? clear : undefined } };
}

export default function InstituteSettingsPage() {
    const { data: school, error, refetch } = useGetSchoolQuery();

    if (error) return <ErrorState error={error} onRetry={refetch} />;
    if (!school) return <Skeleton rows={5} />;

    return <InstituteForm school={school} />;
}

function InstituteForm({ school }: { school: ISchoolProfile }) {
    const saved = toForm(school);
    const form = useForm<ISchoolProfileForm>({ resolver: zodResolver(instituteSchema), defaultValues: saved, values: saved, resetOptions: { keepDirtyValues: true }, mode: "onBlur" });

    const [updateSchool] = useUpdateSchoolMutation();
    const [uploadImage] = useUploadSchoolImageMutation();
    const logo = useImagePick(school.logo, "The logo");
    const signature = useImagePick(school.instituteHeadSign, "The signature");

    const { handleSubmit, reset, formState: { isSubmitting } } = form;

    const handleFormSubmit = async (values: ISchoolProfileForm) => {
        // Every field is sent; an empty one is cleared.
        const body = instituteSchema.parse(values);

        try {
            await updateSchool(body).unwrap();
        } catch (error) {
            showFormError(error, form.setError, FIELDS);
            return;
        }
        reset(body);

        const picks: [SchoolImage, typeof logo][] = [["logo", logo], ["head-sign", signature]];

        for (const [kind, pick] of picks) {
            if (!pick.file) continue;

            try {
                await uploadImage({ kind, file: pick.file }).unwrap();
                pick.clear();
            } catch (error) {
                // The details are saved; the file stays chosen so it can be sent again.
                getApiErrorMessage(error);
                return;
            }
        }

        toast.success("Institute settings saved successfully.");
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
                                    <FormField<ISchoolProfileForm>
                                        name="name"
                                        label="Institute Name"
                                        required
                                        autoComplete="organization"
                                        placeholder="Enter institute name"
                                    />

                                    <FormField<ISchoolProfileForm>
                                        name="eiin"
                                        label="EIIN"
                                        autoComplete="off"
                                        placeholder="Enter EIIN number"
                                    />


                                    <FormField<ISchoolProfileForm>
                                        name="location"
                                        label="Location / Address"
                                        autoComplete="street-address"
                                        placeholder="Enter institute address"
                                    />
                                    <FormField<ISchoolProfileForm>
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
                                    <FormField<ISchoolProfileForm>
                                        name="email"
                                        label="Email Address"
                                        autoComplete="email"
                                        placeholder="example@institute.edu.bd"
                                    />

                                    <FormField<ISchoolProfileForm>
                                        name="phone"
                                        label="Phone Number"
                                        autoComplete="tel"
                                        placeholder="+880 1XXXXXXXXX"
                                    />

                                    <div className="sm:col-span-2">
                                        <FormField<ISchoolProfileForm>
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
                                        description="PNG or JPG. Maximum 2 MB."
                                        accept="image/png,image/jpeg"
                                        aspect="square"
                                        {...logo.field}
                                    />

                                    <ImageUpload
                                        label="Institute Head Signature"
                                        description="Upload a clear scanned signature, PNG or JPG. Maximum 2 MB."
                                        accept="image/png,image/jpeg"
                                        aspect="landscape"
                                        {...signature.field}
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
