import type { IShiftSetup } from "./shift-setup.types";
import type { IShiftSetupForm } from "./shift-setup.types";

export const getShiftDefaultValues = (
    shiftItem?: IShiftSetup | null
): IShiftSetupForm => ({
    shiftName: shiftItem?.shiftName ?? "",
    sl: shiftItem ? String(shiftItem.sl) : "",
    isActive: shiftItem?.isActive ?? true,
});