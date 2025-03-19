import {z} from "zod";



export const messsageSchema = z.object({
    content : z
        .string()
        .min(10)
        .max(300)
})