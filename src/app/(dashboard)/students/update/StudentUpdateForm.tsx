
// "use client";

// import { useState } from "react";
// import {
//     useForm,
//     useFieldArray,
//     useWatch,
//     type Resolver,
// } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";

// import { IStudentForm, IStudentRowForm, } from "../registration/student.types";
// import { getStudentDefaultValues } from "../registration/student.constants";
// import { studentSchema } from "../registration/student.schema";
// import { IStudentFilter, ReusableFilter, } from "@/components/common/filter/ReusableFilter";
// import { genderOptions, religionOptions, } from "@/features/students/student.constants";

// interface IStudentRecord extends IStudentRowForm { id: string; }

// // Demo data
// const demoStudents: IStudentRecord[] = [
//     {
//         id: "student-001",
//         selected: false,
//         roll: "1",
//         studentId: "2026-001",
//         name: "Rahim Ahmed",
//         gender: "male",
//         religion: "islam",
//         fatherName: "Karim Ahmed",
//         motherName: "Fatema Begum",
//         mobile: "01712345678",
//     },
//     {
//         id: "student-002",
//         selected: false,
//         roll: "2",
//         studentId: "2026-002",
//         name: "Nusrat Jahan",
//         gender: "female",
//         religion: "islam",
//         fatherName: "Abdul Hakim",
//         motherName: "Salma Begum",
//         mobile: "01812345678",
//     },
//     {
//         id: "student-003",
//         selected: false,
//         roll: "3",
//         studentId: "2026-003",
//         name: "Sabbir Hossain",
//         gender: "male",
//         religion: "islam",
//         fatherName: "Jamal Hossain",
//         motherName: "Rokeya Begum",
//         mobile: "01912345678",
//     },
//     {
//         id: "student-004",
//         selected: false,
//         roll: "4",
//         studentId: "2026-004",
//         name: "Priya Akter",
//         gender: "female",
//         religion: "hinduism",
//         fatherName: "Bimal Chandra",
//         motherName: "Mita Rani",
//         mobile: "01612345678",
//     },
// ];

// export default function StudentUpdateForm() {
//     const [students, setStudents] = useState<IStudentRecord[]>([]);
//     const [hasSearched, setHasSearched] = useState(false);
//     const [isSearching, setIsSearching] = useState(false);

//     const form = useForm<IStudentForm>({
//         resolver: zodResolver(studentSchema) as Resolver<IStudentForm>,
//         defaultValues: getStudentDefaultValues(),
//         mode: "onBlur",
//     });

//     const { fields, replace } = useFieldArray({
//         control: form.control,
//         name: "students",
//         keyName: "fieldKey",
//     });

//     const studentRows = useWatch({
//         control: form.control,
//         name: "students",
//     });

//     const selectedCount = studentRows?.filter((student) => student?.selected).length ?? 0;

//     const allSelected =
//         fields.length > 0 &&
//         studentRows?.every((student) => student?.selected) === true;

//     const { errors } = form.formState;

//     // Search students
//     const handleSearch = async (values: IStudentFilter) => {
//         setIsSearching(true);
//         setHasSearched(false);

//         try {
//             form.setValue("year", values.year as string);
//             form.setValue("section", values.section as string);
//             form.setValue("group", values.group as string);

//             const studentList = demoStudents.map((student) => ({
//                 ...student,
//                 selected: false,
//             }));

//             setStudents(studentList);

//             replace(
//                 studentList.map(({ id, ...student }) => student)
//             );

//             setHasSearched(true);
//             form.clearErrors("root.selection");
//         } catch (error) {
//             console.error("Failed to load students:", error);
//             setStudents([]);
//             replace([]);
//         } finally {
//             setIsSearching(false);
//         }
//     };

//     // Select all students
//     const handleSelectAll = (checked: boolean) => {
//         fields.forEach((_, index) => {
//             form.setValue(
//                 `students.${index}.selected`,
//                 checked,
//                 { shouldDirty: true }
//             );
//         });

//         form.clearErrors("root.selection");
//     };

//     // Save selected students
//     const handleSave = (values: IStudentForm) => {
//         const changedStudents = values.students
//             .map((student, index) => {
//                 const original = students[index];

//                 if (!student.selected || !original) {
//                     return null;
//                 }

//                 const changes: Record<string, unknown> = {};

//                 const fieldsToCompare = [
//                     "roll",
//                     "studentId",
//                     "name",
//                     "gender",
//                     "religion",
//                     "fatherName",
//                     "motherName",
//                     "mobile",
//                 ] as const;

//                 fieldsToCompare.forEach((field) => {
//                     if (student[field] !== original[field]) {
//                         changes[field] = student[field];
//                     }
//                 });

//                 if (Object.keys(changes).length === 0) {
//                     return null;
//                 }

//                 return {
//                     id: original.id,
//                     ...changes,
//                 };
//             })
//             .filter((student) => student !== null);

//         if (changedStudents.length === 0) {
//             form.setError("root.selection", {
//                 type: "manual",
//                 message: "No changes detected in the selected students.",
//             });
//             return;
//         }

//         console.log("Update payload:", changedStudents);

//         // এখানে আপনার RTK Query mutation call করবেন।
//     };

//     // Common input style
//     const inputClass = "w-full h-8 rounded border border-input bg-background px-2 text-sm outline-none focus:border-primary disabled:opacity-50";

//     return (
//         <div className="w-full space-y-5">

//             {/* Search Filter */}
//             <ReusableFilter
//                 fields={["year", "section", "group"]}
//                 onSearch={handleSearch}
//                 isSearching={isSearching}
//             />

//             {/* Student Table */}
//             {hasSearched && (
//                 <form onSubmit={form.handleSubmit(handleSave)}>
//                     <div className="overflow-hidden rounded-xl border border-border bg-card">

//                         <div className="overflow-x-auto">
//                             <table className="w-full min-w-[1100px] border-collapse text-sm">

//                                 <thead className="bg-muted/50">
//                                     <tr className="border-b border-border text-left">

//                                         <th className="w-12 px-3 py-3 text-center">
//                                             <input
//                                                 type="checkbox"
//                                                 checked={allSelected}
//                                                 onChange={(e) =>
//                                                     handleSelectAll(e.target.checked)
//                                                 }
//                                                 className="size-4 cursor-pointer accent-primary"
//                                             />
//                                         </th>

//                                         {[
//                                             "Roll",
//                                             "Student ID",
//                                             "Student Name",
//                                             "Gender",
//                                             "Religion",
//                                             "Father Name",
//                                             "Mother Name",
//                                             "Mobile No.",
//                                         ].map((heading) => (
//                                             <th
//                                                 key={heading}
//                                                 className="px-3 py-3 font-semibold"
//                                             >
//                                                 {heading}
//                                             </th>
//                                         ))}
//                                     </tr>
//                                 </thead>

//                                 <tbody className="divide-y divide-border">

//                                     {fields.map((field, index) => {
//                                         const student = studentRows?.[index];
//                                         const isEditable = !!student?.selected;

//                                         const rollRegister = form.register(
//                                             `students.${index}.roll`
//                                         );

//                                         const nameRegister = form.register(
//                                             `students.${index}.name`
//                                         );

//                                         const genderRegister = form.register(
//                                             `students.${index}.gender`
//                                         );

//                                         const religionRegister = form.register(
//                                             `students.${index}.religion`
//                                         );

//                                         const fatherRegister = form.register(
//                                             `students.${index}.fatherName`
//                                         );

//                                         const motherRegister = form.register(
//                                             `students.${index}.motherName`
//                                         );

//                                         const mobileRegister = form.register(
//                                             `students.${index}.mobile`
//                                         );

//                                         const selectedRegister = form.register(
//                                             `students.${index}.selected`
//                                         );

//                                         return (
//                                             <tr key={field.fieldKey}>

//                                                 {/* Checkbox */}
//                                                 <td className="px-3 py-2 text-center">
//                                                     <input
//                                                         type="checkbox"
//                                                         {...selectedRegister}
//                                                         onChange={(e) => {
//                                                             selectedRegister.onChange(e);
//                                                             form.clearErrors("root.selection");
//                                                         }}
//                                                         className="size-4 cursor-pointer accent-primary"
//                                                     />
//                                                 </td>

//                                                 {/* Roll */}
//                                                 <td className="px-2 py-2">
//                                                     <input
//                                                         {...rollRegister}
//                                                         readOnly={!isEditable}
//                                                         className={inputClass}
//                                                     />
//                                                 </td>

//                                                 {/* Student ID */}
//                                                 <td className="px-2 py-2">
//                                                     {student?.studentId ?? "-"}
//                                                 </td>

//                                                 {/* Student Name */}
//                                                 <td className="px-2 py-2">
//                                                     <input
//                                                         {...nameRegister}
//                                                         readOnly={!isEditable}
//                                                         className={inputClass}
//                                                     />
//                                                 </td>

//                                                 {/* Gender */}
//                                                 <td className="px-2 py-2">
//                                                     <select
//                                                         {...genderRegister}
//                                                         disabled={!isEditable}
//                                                         className={inputClass}
//                                                     >
//                                                         <option value="">
//                                                             Select Gender
//                                                         </option>

//                                                         {genderOptions.map((option) => (
//                                                             <option
//                                                                 key={option.id}
//                                                                 value={option.id}
//                                                             >
//                                                                 {option.name}
//                                                             </option>
//                                                         ))}
//                                                     </select>
//                                                 </td>

//                                                 {/* Religion */}
//                                                 <td className="px-2 py-2">
//                                                     <select
//                                                         {...religionRegister}
//                                                         disabled={!isEditable}
//                                                         className={inputClass}
//                                                     >
//                                                         <option value="">
//                                                             Select Religion
//                                                         </option>

//                                                         {religionOptions.map((option) => (
//                                                             <option
//                                                                 key={option.id}
//                                                                 value={option.id}
//                                                             >
//                                                                 {option.name}
//                                                             </option>
//                                                         ))}
//                                                     </select>
//                                                 </td>

//                                                 {/* Father Name */}
//                                                 <td className="px-2 py-2">
//                                                     <input
//                                                         {...fatherRegister}
//                                                         readOnly={!isEditable}
//                                                         className={inputClass}
//                                                     />
//                                                 </td>

//                                                 {/* Mother Name */}
//                                                 <td className="px-2 py-2">
//                                                     <input
//                                                         {...motherRegister}
//                                                         readOnly={!isEditable}
//                                                         className={inputClass}
//                                                     />
//                                                 </td>

//                                                 {/* Mobile */}
//                                                 <td className="px-2 py-2">
//                                                     <input
//                                                         {...mobileRegister}
//                                                         readOnly={!isEditable}
//                                                         className={inputClass}
//                                                     />
//                                                 </td>

//                                             </tr>
//                                         );
//                                     })}

//                                     {fields.length === 0 && (
//                                         <tr>
//                                             <td
//                                                 colSpan={9}
//                                                 className="px-4 py-10 text-center text-muted"
//                                             >
//                                                 No students found.
//                                             </td>
//                                         </tr>
//                                     )}

//                                 </tbody>
//                             </table>
//                         </div>

//                         {/* Footer */}
//                         <div className="flex flex-col gap-3 border-t border-border bg-muted/30 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">

//                             <p className="text-sm text-muted">
//                                 Total Students: {fields.length}
//                                 {" · "}
//                                 Selected: {selectedCount}
//                             </p>

//                             <button
//                                 type="submit"
//                                 disabled={selectedCount === 0}
//                                 className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
//                             >
//                                 Update Selected
//                             </button>

//                         </div>
//                     </div>

//                     {/* Error Message */}
//                     {errors.root?.selection?.message && (
//                         <p className="mt-2 text-sm text-danger">
//                             {errors.root.selection.message}
//                         </p>
//                     )}
//                 </form>
//             )}
//         </div>
//     );
// }
