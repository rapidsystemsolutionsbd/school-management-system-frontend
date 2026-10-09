"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/common/buttons";

import { FormCheckbox, FormField, FormFile, FormRadio, FormSelect, FormTextarea } from "@/components/form";

import { DataTable, type TableColumn } from "@/components/common/tables";

import studentsData from "@/data/students.json";
import { StatusBadge } from "@/components/common/tables/StatusBadge";

/* =========================
   Form Schema
========================= */

const loginSchema = z.object({
    email: z.string().email("Please enter a valid email"),

    password: z.string().min(6, "Password must be at least 6 characters"),

    gender: z.string().min(1, "Please select gender"),

    termsAccepted: z.boolean().refine((value) => value === true, "You must accept the terms"),
});

/* =========================
   Form Type
========================= */

type LoginFormValues = z.infer<typeof loginSchema>;

/* =========================
   Student Type
========================= */

interface Student {
    id: string;
    studentId: string;
    name: string;
    email: string;
    phone: string;
    gender: string;
    class: string;
    section: string;
    roll: number;
    status: string;
    admissionDate: string;
}

/* =========================
   Home
========================= */

export default function Home() {
    /* =========================
     Server Pagination Test
  ========================= */

    const [serverPage, setServerPage] = useState(1);

    const [serverPageSize, setServerPageSize] = useState(10);

    /* =========================
     Student Data
  ========================= */

    const students = studentsData.data as Student[];

    /*
     * Our mock API says total = 125.
     *
     * Real backend:
     *
     * data.total
     */

    const totalStudents = studentsData.total;

    /* =========================
     Form Submit
  ========================= */

    const handleSubmit = (data: LoginFormValues) => {
        console.log("Form Data:", data);
    };

    const handleStatusToggle = async (student: Student) => {
        try {
            alert("update");
            // await updateStudentStatus({ id: student.id, status: !student.status, }).unwrap();
        } catch (error) {
            console.error("Status update failed:", error);
        }
    };
    /* =========================
     Table Columns
  ========================= */

    const columns: TableColumn<Student>[] = [
        {
            key: "studentId",
            header: "Student ID",
        },

        {
            key: "name",
            header: "Name",
        },

        {
            key: "email",
            header: "Email",
        },

        {
            key: "phone",
            header: "Phone",
        },

        {
            key: "class",
            header: "Class",
        },

        {
            key: "section",
            header: "Section",
        },

        {
            key: "roll",
            header: "Roll",
        },

        {
            key: "status",
            header: "Status",

            render: (value, row) => (
                <StatusBadge
                    status={value as boolean}
                    onToggle={
                        (status) => alert(status)
                        // updateStudentStatus({
                        //   id: row.id,
                        //   status,
                        // }).unwrap()
                    }
                />
            ),
        },

        {
            key: "admissionDate",
            header: "Admission Date",
        },
    ];

    return (
        <main className="bg-background text-foreground min-h-screen p-6 sm:p-10">
            <div className="mx-auto max-w-7xl">
                {/* =========================
                    Header
                ========================= */}

                <div>
                    <h1 className="text-3xl font-bold">School Management System</h1>

                    <p className="text-muted mt-2">Custom Design System</p>
                </div>

                {/* =========================
                    Buttons
                ========================= */}

                <section className="mt-8">
                    <h2 className="mb-4 text-xl font-semibold">Button Testing</h2>

                    <div className="flex flex-wrap gap-3">
                        <Button type="submit" />

                        <Button type="cancel" />

                        <Button type="reset" />

                        <Button type="search" />
                    </div>
                </section>

                {/* =========================
                    Form
                ========================= */}

                <section className="mt-10">
                    <h2 className="mb-4 text-xl font-semibold">Form Testing</h2>

                    <div className="border-border bg-card max-w-xl rounded-lg border p-6">
                        <form
                            onSubmit={handleSubmit}
                            options={{
                                resolver: zodResolver(loginSchema),

                                defaultValues: {
                                    email: "",
                                    password: "",
                                    gender: "",
                                    termsAccepted: false,
                                },
                            }}
                            className="space-y-5"
                        >
                            <FormField<LoginFormValues> name="email" label="Email" type="email" required />

                            <FormField<LoginFormValues> name="password" label="Password" type="password" required />

                            <FormSelect<LoginFormValues>
                                name="gender"
                                label="Gender"
                                placeholder="Select gender"
                                required
                                options={[
                                    {
                                        label: "Male",
                                        value: "male",
                                    },
                                    {
                                        label: "Female",
                                        value: "female",
                                    },
                                    {
                                        label: "Other",
                                        value: "other",
                                    },
                                ]}
                            />
                            <FormRadio
                                name="gender"
                                label="Gender"
                                required
                                options={[
                                    { label: "Male", value: "male" },
                                    { label: "Female", value: "female" },
                                ]}
                            />

                            <FormCheckbox name="hasDisability" label="Student has special needs" />

                            <FormTextarea name="remarks" label="Remarks" />

                            <FormFile name="photo" label="Student Photo" accept="image/png,image/jpeg" required />

                            <FormCheckbox<LoginFormValues> name="termsAccepted" label="I agree to the terms and conditions" required />

                            <div className="flex gap-3">
                                <Button type="submit">Login</Button>

                                <Button type="reset">Reset</Button>
                            </div>
                        </form>
                    </div>
                </section>

                {/* =========================
                    Student Table
                ========================= */}

                <section className="mt-12">
                    {/* Header */}

                    {/* =========================
                        SERVER PAGINATION EXAMPLE
                    ========================= */}

                    <div className="mt-12">
                        <h2 className="mb-2 text-xl font-semibold">Server Pagination Example</h2>

                        <p className="text-muted mb-4 text-sm">This is how the same DataTable will work with RTK Query/backend.</p>

                        <DataTable<Student>
                            data={students}
                            columns={columns}
                            rowKey="id"
                            actions={{
                                view: (student) => {
                                    console.log("Server View:", student);
                                },

                                edit: (student) => {
                                    console.log("Server Edit:", student);
                                },

                                delete: (student) => {
                                    console.log("Server Delete:", student);
                                },
                            }}
                            pagination={{
                                mode: "server",

                                page: serverPage,

                                pageSize: serverPageSize,

                                total: totalStudents,

                                onPageChange: setServerPage,

                                onPageSizeChange: setServerPageSize,
                            }}
                        />
                    </div>
                </section>
            </div>
        </main>
    );
}
