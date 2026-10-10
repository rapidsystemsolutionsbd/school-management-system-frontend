import { z } from "zod";

export const httpMethods = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const;

export const endpointPermissionSchema = z.object({
    endpoint: z.string().trim().min(1, "Endpoint is required.").startsWith("/", "Endpoint must start with '/'.").max(255, "Endpoint cannot exceed 255 characters."),

    httpMethod: z.enum(httpMethods, {
        message: "Please select an HTTP method.",
    }),

    permissionId: z.string().min(1, "Please select a permission."),

    description: z.string().trim().min(1, "Description is required.").max(500, "Description cannot exceed 500 characters."),
});

export const updateEndpointPermissionSchema = z.object({
    description: z.string().trim().min(1, "Description is required.").max(500, "Description cannot exceed 500 characters."),
});

export type EndpointPermissionFormValues = z.infer<typeof endpointPermissionSchema>;

export type UpdateEndpointPermissionFormValues = z.infer<typeof updateEndpointPermissionSchema>;
