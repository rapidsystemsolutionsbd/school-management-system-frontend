"use client";

import * as React from "react";
import {
    FormProvider,
    type FieldValues,
    type UseFormReturn,
} from "react-hook-form";

export interface FormProps<T extends FieldValues>
    extends Omit<
        React.FormHTMLAttributes<HTMLFormElement>,
        "onSubmit"
    > {
    form: UseFormReturn<T>;
    onSubmit: (data: T) => void | Promise<void>;
}

export function Form<T extends FieldValues>({
    form,
    onSubmit,
    children,
    ...props
}: FormProps<T>) {
    return (
        <FormProvider {...form}>
            <form
                {...props}
                onSubmit={form.handleSubmit(onSubmit)}
            >
                {children}
            </form>
        </FormProvider>
    );
}