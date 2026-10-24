export interface IStudentSummary {
    sl: string;
    studentId: string;
    name: string;
    academicYear: string;
    className: string;
    section: string;
    group: string;
    gender: string;
    age: number;
    religion: string;
}

const names = [
    "Rahim Ahmed",
    "Nusrat Jahan",
    "Sabbir Hossain",
    "Priya Akter",
    "Tanvir Hasan",
    "Sumaiya Islam",
    "Mehedi Hasan",
    "Mim Akter",
    "Rakib Hossain",
    "Jannatul Ferdous",
    "Sakib Ahmed",
    "Tanjina Rahman",
    "Fahim Islam",
    "Ayesha Siddika",
    "Imran Hossain",
    "Nabila Akter",
    "Arif Hasan",
    "Sadia Sultana",
    "Rifat Ahmed",
    "Mahiya Rahman",
];

const classes = [
    "Class 6",
    "Class 7",
    "Class 8",
    "Class 9",
    "Class 10",
];

const sections = ["Doyel", "Payra", "Tiya", "Moyna"];

const groups = ["Science", "Humanities", "Business Studies"];

const genders = ["Male", "Female"];

const religions = ["Islam", "Hinduism", "Buddhism", "Christianity"];

export const demoStudents: IStudentSummary[] = Array.from(
    { length: 1000 },
    (_, index) => {
        const studentNumber = index + 1;

        const randomItem = <T,>(items: T[]): T =>
            items[Math.floor(Math.random() * items.length)];

        return {
            sl: `student-${String(studentNumber).padStart(4, "0")}`,
            studentId: `2026-${String(studentNumber).padStart(4, "0")}`,
            name: randomItem(names),
            academicYear: "2026",
            className: randomItem(classes),
            section: randomItem(sections),
            group: randomItem(groups),
            gender: randomItem(genders),
            age: Math.floor(Math.random() * 10) + 9, // 9–18 years
            religion: randomItem(religions),
        };
    },
);