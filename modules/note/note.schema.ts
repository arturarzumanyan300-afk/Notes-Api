import { title } from "node:process"
import {object, z} from "zod"

export const createNoteSchema=z.object({
    title:z
    .string()
    .min(1),
    content:z
    .string()
    .min(6)
})
export const updateNoteSchema=z.object({
    title:z
    .string()
    .min(1),
    content:z
    .string()
    .min(6)
})