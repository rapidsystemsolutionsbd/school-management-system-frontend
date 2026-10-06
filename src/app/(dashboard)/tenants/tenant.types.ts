
export interface ITenantForm {
    name: string;
    domain: string;
    isActive: boolean;
}

export interface ITenant extends ITenantForm {
    id: string;
    createdAt?: string;
    updatedAt?: string
}

