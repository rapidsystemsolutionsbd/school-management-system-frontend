import type { ISetupOption } from "@/app/(dashboard)/configuration/class-config/class-configuration.types";
import type {
    ISmsTemplate,
    ISmsTemplateForm,
} from "./smsTemplate.types";

export const SMS_TEMPLATE_TYPE = {
    ABSENT: "absent",
    PRESENT: "present",
} as const;

export const smsTemplateTypeOptions: ISetupOption[] = [
    {
        name: "Absent",
        id: SMS_TEMPLATE_TYPE.ABSENT,
    },
    {
        name: "Present",
        id: SMS_TEMPLATE_TYPE.PRESENT,
    },
];

export const EMPTY_VALUES: ISmsTemplateForm = {
    title: "",
    type: SMS_TEMPLATE_TYPE.ABSENT,
    body: "",
};

export const initialSmsTemplates: ISmsTemplate[] = [];