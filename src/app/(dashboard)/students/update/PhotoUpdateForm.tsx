
"use client";

import { useRef, useState } from "react";
import {
    useFieldArray,
    useForm,
    useWatch,
    type Resolver,
} from "react-hook-form";
import { z } from "zod";
import {
    FileArchive,
    ImagePlus,
    Upload,
    UserRound,
    X,
} from "lucide-react";

import { Button } from "@/components/common/buttons";
import { Form, } from "@/components/form";

import { zodResolver } from "@hookform/resolvers/zod";
import { ReusableFilter } from "@/components/common/filter/ReusableFilter";
import Image from "next/image";

// --------------------------------------------------
// Types and validation
// --------------------------------------------------

interface IPhotoStudent {
    studentId: string;
    roll: string;
    name: string;
    fatherName: string;
    motherName: string;
    currentPhoto: string;
    photoFile: File | null;
}

interface IPhotoUpdateForm {
    year: string;
    section: string;
    group: string;
    students: IPhotoStudent[];
}

interface IStudentFilter {
    year: string;
    section: string;
    group: string;
}

const photoUpdateSchema = z.object({
    year: z.string().min(1, "Please select an academic year."),
    section: z.string().min(1, "Please select a section."),
    group: z.string().min(1, "Please select a group."),
    students: z.array(
        z.object({
            studentId: z.string(),
            roll: z.string(),
            name: z.string(),
            fatherName: z.string(),
            motherName: z.string(),
            currentPhoto: z.string(),
            photoFile: z.any().nullable(),
        }),
    ),
});

// --------------------------------------------------
// Demo data
// Replace this with your RTK Query response.
// --------------------------------------------------

const demoStudents: IPhotoStudent[] = [
    {
        studentId: "2026-001",
        roll: "1",
        name: "Rahim Ahmed",
        fatherName: "Karim Ahmed",
        motherName: "Fatema Begum",
        currentPhoto: "",
        photoFile: null,
    },
    {
        studentId: "2026-002",
        roll: "2",
        name: "Nusrat Jahan",
        fatherName: "Abdul Hakim",
        motherName: "Salma Begum",
        currentPhoto: "",
        photoFile: null,
    },
    {
        studentId: "2026-003",
        roll: "3",
        name: "Sabbir Hossain",
        fatherName: "Jamal Hossain",
        motherName: "Rokeya Begum",
        currentPhoto: "",
        photoFile: null,
    },
    {
        studentId: "2026-004",
        roll: "4",
        name: "Priya Akter",
        fatherName: "Bimal Chandra",
        motherName: "Mita Rani",
        currentPhoto: "",
        photoFile: null,
    },
];

export default function PhotoUpdateForm() {
    const [hasSearched, setHasSearched] = useState(false);
    const [isSearching, setIsSearching] = useState(false);
    const [isUploadingZip, setIsUploadingZip] = useState(false);
    const [zipFile, setZipFile] = useState<File | null>(null);

    const zipInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<IPhotoUpdateForm>({
        resolver: zodResolver(
            photoUpdateSchema,
        ) as Resolver<IPhotoUpdateForm>,
        defaultValues: {
            year: "",
            section: "",
            group: "",
            students: [],
        },
        mode: "onBlur",
    });

    const { fields, replace } = useFieldArray({
        control: form.control,
        name: "students",
        keyName: "fieldKey",
    });

    const studentRows = useWatch({
        control: form.control,
        name: "students",
    });
    // --------------------------------------------------
    // Search students
    // --------------------------------------------------

    const handleSearch = async (values: IStudentFilter) => {
        setIsSearching(true);
        setHasSearched(false);

        try {
            // Save selected filters in the parent form.
            form.setValue("year", values.year);
            form.setValue("section", values.section);
            form.setValue("group", values.group);

            console.log("Search filters:", values);

            // Demo data: replace with your RTK Query response.
            replace(
                demoStudents.map((student) => ({
                    ...student,
                    photoFile: null,
                }))
            );

            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load students:", error);
            replace([]);
        } finally {
            setIsSearching(false);
        }
    };
    // --------------------------------------------------
    // Select an individual photo
    // --------------------------------------------------

    const handlePhotoChange = (
        index: number,
        file: File | undefined,
    ) => {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            form.setError(`students.${index}.photoFile`, {
                type: "manual",
                message: "Please select an image file.",
            });
            return;
        }

        form.clearErrors(`students.${index}.photoFile`);

        form.setValue(
            `students.${index}.photoFile`,
            file,
            {
                shouldDirty: true,
                shouldValidate: true,
            },
        );
    };

    const clearPhoto = (index: number) => {
        form.setValue(
            `students.${index}.photoFile`,
            null,
            { shouldDirty: true },
        );

        form.clearErrors(`students.${index}.photoFile`);
    };

    // --------------------------------------------------
    // Bulk ZIP selection
    // --------------------------------------------------

    const handleZipChange = (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (
            !file.name.toLowerCase().endsWith(".zip") &&
            file.type !== "application/zip" &&
            file.type !== "application/x-zip-compressed"
        ) {
            alert("Please select a ZIP file.");
            event.target.value = "";
            return;
        }

        setZipFile(file);
    };

    const handleZipUpload = async () => {
        if (!zipFile) {
            zipInputRef.current?.click();
            return;
        }

        setIsUploadingZip(true);

        try {
            const payload = new FormData();

            payload.append("file", zipFile);
            payload.append("year", form.getValues("year"));
            payload.append("section", form.getValues("section"));
            payload.append("group", form.getValues("group"));

            // TODO: Call your RTK Query ZIP upload mutation.
            // Example:
            // await bulkUploadPhotos(payload).unwrap();

            console.log("Bulk photo upload file:", zipFile.name);
            console.log("Bulk upload metadata:", {
                year: form.getValues("year"),
                section: form.getValues("section"),
                group: form.getValues("group"),
            });

            alert(
                "ZIP selected successfully. Connect the RTK Query mutation to process it.",
            );
        } catch (error) {
            console.error("Bulk photo upload failed:", error);
        } finally {
            setIsUploadingZip(false);
        }
    };

    // --------------------------------------------------
    // Update only changed photos
    // --------------------------------------------------

    const handleSave = async (values: IPhotoUpdateForm) => {
        const changedPhotos = values.students
            .filter(
                (
                    student,
                ): student is IPhotoStudent & { photoFile: File } =>
                    student.photoFile instanceof File,
            )
            .map((student) => ({
                studentId: student.studentId,
                photo: student.photoFile,
            }));

        if (changedPhotos.length === 0) {
            form.setError("root.selection", {
                type: "manual",
                message: "Please upload a new photo for at least one student.",
            });
            return;
        }

        form.clearErrors("root.selection");

        // Payload contains only students with newly selected photos.
        console.log("Changed photo payload:", changedPhotos);

        // For a multipart/form-data RTK Query mutation:
        const payload = new FormData();

        changedPhotos.forEach((student, index) => {
            payload.append(
                `photos[${index}][studentId]`,
                student.studentId,
            );

            payload.append(
                `photos[${index}][photo]`,
                student.photo,
            );
        });

        // TODO: Replace with your RTK Query mutation.
        // await updateStudentPhotos(payload).unwrap();
    };

    const selectedPhotoCount =
        studentRows?.filter(
            (student) => student?.photoFile instanceof File,
        ).length ?? 0;

    return (
        <Form form={form} onSubmit={handleSave}>
            <div className="w-full space-y-5">
                {/* Page actions */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                    <div className="flex flex-wrap items-center justify-end gap-2 w-full">
                        <input
                            ref={zipInputRef}
                            type="file"
                            accept=".zip,application/zip"
                            className="hidden"
                            onChange={handleZipChange}
                        />

                        <Button
                            type="search"
                            onClick={() => zipInputRef.current?.click()}
                        >
                            <FileArchive className="mr-2 size-4" />
                            Choose ZIP
                        </Button>

                        {zipFile && (
                            <div className="flex max-w-56 items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
                                <span className="truncate text-sm text-foreground">
                                    {zipFile.name}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setZipFile(null);

                                        if (zipInputRef.current) {
                                            zipInputRef.current.value = "";
                                        }
                                    }}
                                    aria-label="Remove ZIP file"
                                    className="text-muted hover:text-danger"
                                >
                                    <X className="size-4" />
                                </button>
                            </div>
                        )}

                        <Button
                            type="submit"
                            onClick={handleZipUpload}
                            disabled={!zipFile || isUploadingZip}
                        >
                            <Upload className="mr-2 size-4" />
                            {isUploadingZip
                                ? "Uploading..."
                                : "Bulk Upload"}
                        </Button>
                    </div>
                </div>

                {/* Search filters */}
                <ReusableFilter
                    fields={["year", "section", "group"]}
                    onSearch={handleSearch}
                    isSearching={isSearching}
                />

                {/* Student table */}
                {hasSearched && (
                    <div className="overflow-hidden rounded-xl border border-border bg-card">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-max border-collapse text-sm">
                                <thead className="bg-muted/50">
                                    <tr className="border-b border-border text-left">
                                        {[
                                            "Student ID",
                                            "Roll",
                                            "Current Photo",
                                            "Student Name",
                                            "Father's Name",
                                            "Mother's Name",
                                            "Upload New Photo",
                                        ].map((heading) => (
                                            <th
                                                key={heading}
                                                className="whitespace-nowrap px-4 py-3 font-semibold text-foreground"
                                            >
                                                {heading}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">
                                    {fields.map((field, index) => {
                                        const student = studentRows?.[index];
                                        const photoFile = student?.photoFile;

                                        const previewUrl =
                                            photoFile instanceof File
                                                ? URL.createObjectURL(photoFile)
                                                : student?.currentPhoto;

                                        return (
                                            <tr
                                                key={field.fieldKey}
                                                className="transition-colors hover:bg-muted/20"
                                            >
                                                <td className="px-4 py-3 font-medium text-foreground">
                                                    {field.studentId}
                                                </td>

                                                <td className="px-4 py-3 text-foreground">
                                                    {field.roll}
                                                </td>

                                                <td className="px-4 py-3">
                                                    <div className="flex size-14 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted/30">
                                                        {previewUrl ? (
                                                            <Image
                                                                src={previewUrl}
                                                                alt={`${field.name} photo`}
                                                                width={56}
                                                                height={56}
                                                                unoptimized
                                                                className="size-full object-cover"
                                                            />
                                                        ) : (
                                                            <UserRound className="size-7 text-muted" />
                                                        )}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-3 text-foreground">
                                                    {field.name}
                                                </td>

                                                <td className="px-4 py-3 text-foreground">
                                                    {field.fatherName}
                                                </td>

                                                <td className="px-4 py-3 text-foreground">
                                                    {field.motherName}
                                                </td>

                                                <td className="px-4 py-3">
                                                    <div className="flex min-w-52 items-center gap-2">
                                                        <input
                                                            id={`photo-${field.fieldKey}`}
                                                            type="file"
                                                            accept="image/*"
                                                            className="hidden"
                                                            onChange={(event) => {
                                                                handlePhotoChange(
                                                                    index,
                                                                    event.target.files?.[0],
                                                                );

                                                                // Allow selecting the same file again.
                                                                event.target.value = "";
                                                            }}
                                                        />

                                                        <label
                                                            htmlFor={`photo-${field.fieldKey}`}
                                                            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 font-medium text-foreground transition-colors hover:bg-muted/50"
                                                        >
                                                            <ImagePlus className="size-4 text-primary" />
                                                            {photoFile
                                                                ? "Change Photo"
                                                                : "Choose Photo"}
                                                        </label>

                                                        {photoFile && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    clearPhoto(index)
                                                                }
                                                                aria-label={`Remove new photo for ${field.name}`}
                                                                className="rounded-md p-2 text-muted hover:bg-muted/50 hover:text-danger"
                                                            >
                                                                <X className="size-4" />
                                                            </button>
                                                        )}
                                                    </div>

                                                    {photoFile instanceof File && (
                                                        <p className="mt-1 max-w-56 truncate text-xs text-muted">
                                                            {photoFile.name}
                                                        </p>
                                                    )}

                                                    {form.formState.errors.students?.[index]?.photoFile?.message && (
                                                        <p className="mt-1 text-xs text-danger">
                                                            {String(
                                                                form.formState.errors.students[index]?.photoFile?.message,
                                                            )}
                                                        </p>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}

                                    {fields.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan={7}
                                                className="px-4 py-10 text-center text-muted"
                                            >
                                                No students found for the selected filters.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Footer */}
                        <div className="flex flex-col gap-3 border-t border-border bg-muted/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-muted">
                                Total students: {fields.length}
                                {" · "}
                                Photos selected: {selectedPhotoCount}
                            </p>

                            <Button
                                type="submit"
                                disabled={
                                    fields.length === 0 ||
                                    selectedPhotoCount === 0
                                }
                            >
                                <Upload className="mr-2 size-4" />
                                Update Photos
                            </Button>
                        </div>
                    </div>
                )}

                {form.formState.errors.root?.selection?.message && (
                    <p className="text-sm text-danger">
                        {form.formState.errors.root.selection.message}
                    </p>
                )}
            </div>
        </Form>
    );
}
