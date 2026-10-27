import { ISetupOption } from "@/app/(dashboard)/configuration/class-config/class-configuration.types";

export const periodOptions: ISetupOption[] = Array.from(
    { length: 10 },
    (_, index) => ({
        name: `${index + 1}${["st", "nd", "rd"][index] ?? "th"} Period`,
        id: `${index + 1}`,
    })
);