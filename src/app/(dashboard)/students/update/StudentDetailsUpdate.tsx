/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useState } from "react";
import {
    useFieldArray,
    useForm,
    useWatch,
    type Resolver,
} from "react-hook-form";
import { z } from "zod";
import {
    Pencil,
    Upload,
    UserRound,
} from "lucide-react";

import { Button } from "@/components/common/buttons";
import { Form, } from "@/components/form";

import { zodResolver } from "@hookform/resolvers/zod";
import { IStudentFilter, ReusableFilter } from "@/components/common/filter/ReusableFilter";
import Image from "next/image";
import { StudentInfoModal } from "./StudentInfoModal";
import { useLazyGetAllStudentsShortListQuery } from "@/lib/api/studentApi";
import { getImageUrl } from "@/utils/imageUrl";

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



export default function StudentDetailsUpdate() {
    const [hasSearched, setHasSearched] = useState(false);
    const [editingStudent, setEditingStudent] = useState<any>(null);

    const [
        getStudentInfo,
        { isFetching: isSearching },
    ] = useLazyGetAllStudentsShortListQuery();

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
        setHasSearched(false);

        try {
            form.setValue("year", values.year as string);
            form.setValue("section", values.section as string);
            form.setValue("group", values.group as string);

            const filters = Object.entries({
                year: values.year,
                section: values.section,
                group: values.group,
            })
                .filter(([, value]) => Boolean(value))
                .map(([key, value]) => ({
                    key,
                    value: String(value),
                }));

            const response = await getStudentInfo({
                filters,
                page: 1,
                pageSize: 200,
            }).unwrap();

            // Assuming API response is IApiResponse<IStudent[]>
            const students = response.items ?? [];

            replace(
                students.map((student) => ({
                    studentId: student.studentId,
                    roll: String(student.roll ?? ""),
                    name: student.name ?? "",
                    fatherName: student.fatherName ?? "",
                    motherName: student.motherName ?? "",
                    currentPhoto: getImageUrl(student.photoURL ?? ""),
                    photoFile: null,
                }))
            );

            setHasSearched(true);
        } catch (error) {
            console.error("Failed to load students:", error);
            replace([]);
        }
    };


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



                <ReusableFilter
                    fields={["year", "class", "section", "group"]}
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
                                            "Update",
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
                                                    <button
                                                        type="button"
                                                        onClick={() => setEditingStudent(student)}
                                                        className="inline-flex items-center gap-2 text-primary cursor-pointer"
                                                    >
                                                        <Pencil className="size-4" />
                                                        Update
                                                    </button>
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
            {editingStudent && (
                <StudentInfoModal
                    student={editingStudent}
                    onClose={() => setEditingStudent(null)}
                    onSave={async (studentId, values) => {
                        console.log("Student ID:", studentId);
                        console.log("Updated values:", values);


                        setEditingStudent(null);
                    }}
                />
            )}
        </Form>
    );
}
