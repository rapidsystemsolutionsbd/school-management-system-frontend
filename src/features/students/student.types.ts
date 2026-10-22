import { z } from "zod";
import { studentAdmissionSchema } from "../../app/(dashboard)/students/registration/student.schema";

export type StudentAdmissionFormValues = z.infer<typeof studentAdmissionSchema>;
