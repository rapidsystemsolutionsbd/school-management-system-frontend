"use client";

import * as React from "react";
import {
    FormProvider,
    useForm,
    type DefaultValues,
    type FieldValues,
    type SubmitHandler,
    type UseFormProps,
} from "react-hook-form";

interface FormProps<T extends FieldValues>
    extends Omit<
        React.FormHTMLAttributes<HTMLFormElement>,
        "onSubmit"
    > {
    defaultValues?: DefaultValues<T>;
    onSubmit: SubmitHandler<T>;
    children: React.ReactNode;
    options?: UseFormProps<T>;
}

export function Form<T extends FieldValues>({
    defaultValues,
    onSubmit,
    children,
    options,
    ...props
}: FormProps<T>) {
    const methods = useForm<T>({
        defaultValues,
        ...options,
    });

    return (
        <FormProvider {...methods}>
            <form
                {...props}
                onSubmit={methods.handleSubmit(onSubmit)}
            >
                {children}
            </form>
        </FormProvider>
    );
}