export interface IFormInput {
    name: string;
    label: string;
    register: (name: string) => Record<string, unknown>;
    required?: boolean;
    helperText?: string;
    error?: string;
    className?: string;
}
