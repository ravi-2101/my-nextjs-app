import {z} from "zod";

export const userNameValidation = z
        .string()
        .min(2, "Username contain atleast 2 character")
        .max(20, "Username contain upto 20  character")



export const signUpSchema = z.object({
    userName : userNameValidation,
    email : z.string().email({message : "invalid email address!"}),
    password : z.string().min(6,{message : "password must contain 6 characters!"})
})