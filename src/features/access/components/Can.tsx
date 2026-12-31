"use client";

import type { ReactNode } from "react";

import { useCan } from "../useAccess";

export function Can({ code, children }: { code: string; children: ReactNode }) {
    return useCan(code) ? <>{children}</> : null;
}
