"use client";
import { useRef, useState } from "react";
import {
    FileArchive,
    ImagePlus,
    Upload,
    UserRound,
    X,
} from "lucide-react";
import { Button } from "@/components/common/buttons";
import { IStudentFilter, ReusableFilter } from "@/components/common/filter/ReusableFilter";
import Image from "next/image";
import { useGetAllStudentsShortListQuery, useUpdateStudentPhotoByIdMutation } from "@/lib/api/studentApi";
import { ISearchItemId } from "../reports/StudentReport";
import { getApiErrorMessage } from "@/lib/ApiErrorHandle";
import { toast } from "react-toastify";
import { getImageUrl } from "@/utils/imageUrl";


// --------------------------------------------------
// Demo data
// --------------------------------------------------

export default function PhotoUpdateForm() {
    const [hasSearched, setHasSearched] = useState(false);
    const [uploadingStudentId, setUploadingStudentId] = useState<string | null>(null);

    const [updateStudentPhoto] = useUpdateStudentPhotoByIdMutation();

    const [isUploadingZip, setIsUploadingZip] = useState(false);
    const [zipFile, setZipFile] = useState<File | null>(null);

    const zipInputRef = useRef<HTMLInputElement>(null);

    const [selectedFilterId, setSelectedFilterId] = useState<ISearchItemId>({
        academicYearId: "",
        versionId: "",
        shiftId: "",
        classId: "",
        sectionId: "",
        groupId: "",
    });

    const filters = Object.entries(selectedFilterId)
        .filter(([, value]) => Boolean(value))
        .map(([key, value]) => ({
            key,
            value,
        }));

    const {
        data: studentData,
        isFetching,
    } = useGetAllStudentsShortListQuery(
        {
            filters,
            page: 1,
            pageSize: 200,
        },
        {
            skip: !hasSearched,
        },
    );

    console.log({ studentData })

    const handleSearch = (values: IStudentFilter) => {
        setSelectedFilterId({
            academicYearId: values.year as string,
            versionId: values.version as string,
            shiftId: values.shift as string,
            classId: values.class as string,
            sectionId: values.section as string,
            groupId: values.group as string,
        });

        setHasSearched(true);
    };
    // --------------------------------------------------
    // Select an individual photo
    // --------------------------------------------------

    const handlePhotoChange = async (
        studentId: string,
        file: File | undefined,
    ) => {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image file.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must not exceed 5 MB.");
            return;
        }

        try {
            setUploadingStudentId(studentId);

            const response = await updateStudentPhoto({
                id: studentId,
                file: file,
            }).unwrap();

            if (response.message) {
                toast.success(
                    response.message || "Student photo updated successfully.",
                );
            }
        } catch (error) {
            getApiErrorMessage(error);
        } finally {
            setUploadingStudentId(null);
        }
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
            payload.append("year", selectedFilterId.academicYearId);
            payload.append("section", selectedFilterId.sectionId);
            payload.append("group", selectedFilterId.sectionId);

            // TODO: Call your RTK Query ZIP upload mutation.
            // Example:
            // await bulkUploadPhotos(payload).unwrap();


            alert(
                "ZIP selected successfully. Connect the RTK Query mutation to process it.",
            );
        } catch (error) {
            console.error("Bulk photo upload failed:", error);
        } finally {
            setIsUploadingZip(false);
        }
    };




    return (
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
                fields={["year", "class", "section", "group"]}
                onSearch={handleSearch}
                isSearching={isFetching}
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
                                {studentData?.items?.map((field) => (
                                    <tr
                                        key={field.studentId}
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
                                                {field.photoURL ? (
                                                    <Image
                                                        src={getImageUrl(field.photoURL)}
                                                        alt={field.name}
                                                        width={80}
                                                        height={80}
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
                                                    id={`photo-${field.studentId}`}
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    disabled={
                                                        uploadingStudentId === field.studentId
                                                    }
                                                    onChange={(event) => {
                                                        handlePhotoChange(
                                                            field.id,
                                                            event.target.files?.[0],
                                                        );

                                                        event.target.value = "";
                                                    }}
                                                />

                                                <label
                                                    htmlFor={`photo-${field.studentId}`}
                                                    className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 font-medium text-foreground transition-colors hover:bg-muted/50 ${uploadingStudentId === field.studentId
                                                        ? "pointer-events-none opacity-50"
                                                        : ""
                                                        }`}
                                                >
                                                    {uploadingStudentId === field.studentId ? (
                                                        <>
                                                            <Upload className="size-4 animate-pulse text-primary" />
                                                            Uploading...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <ImagePlus className="size-4 text-primary" />
                                                            Change Photo
                                                        </>
                                                    )}
                                                </label>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {isFetching && (
                                    <tr>
                                        <td
                                            colSpan={7}
                                            className="px-4 py-10 text-center text-muted"
                                        >
                                            Loading students...
                                        </td>
                                    </tr>
                                )}

                                {!isFetching && (studentData?.items?.length ?? 0) === 0 && (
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
                </div>
            )}


        </div>
    );
}
