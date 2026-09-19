import { z } from "zod";
import { studentAdmissionSchema } from "./student.schema";

export type StudentAdmissionFormValues = z.infer<
    typeof studentAdmissionSchema
>;