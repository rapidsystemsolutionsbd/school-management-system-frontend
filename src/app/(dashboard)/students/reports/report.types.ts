
export interface ReportColumn<T> {
    key: keyof T | string;
    header: string;
    width?: number;
    format?: (value: unknown, row: T) => string | number;
}

export interface ReportMetadata {
    label: string;
    value: string | number;
}

export interface ReportConfig<T extends object> {
    title: string;
    fileName: string;
    schoolName: string;
    schoolAddress?: string;
    logoUrl?: string;
    footerText?: string;
    metadata?: ReportMetadata[];
    columns: ReportColumn<T>[];
    data: T[];
}
