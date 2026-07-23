import {z} from "zod"

export const registerSchema=z.object({
    email:z
    .string()
    .email("Invalid email"),
    password:z
    .string()
    .min(6,"password min 6 chars")
}
)
export const loginSchema=z.object({
    email:z
    .string()
    .email("Invalid email"),
    password:z
    .string()
    .min(6,"password min 6 chars")
}
)
export const refreshSchema=z.object({
    refreshToken:z
    .string()
    .min(1,"Refresh Token is required")
})
export const logoutSchema=z.object({
    refreshToken:z
    .string()
    .min(1,"Refresh Token is required")
})