import { StudentAdmissionForm } from "@/components/student/admission/StudentAdmissionForm";

export default function StudentAdmissionPage() {
    return (
        <main className="container mx-auto px-4 py-6">
            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-tight">Student Admission</h1>

                <p className="text-muted-foreground mt-1 text-sm">Register a new student and provide all required information.</p>
            </div>

            <StudentAdmissionForm />
        </main>
    );
}
