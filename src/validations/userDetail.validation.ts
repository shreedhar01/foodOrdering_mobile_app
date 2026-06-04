import z from "zod";

export const userDetail = z.object({
  profileImage: z
    .string()
    .min(1, "Profile image is required")
    .startsWith("file://", "Invalid image uri"),
  fullName: z
    .string()
    .min(3, "Name length should be greater then 3")
    .max(30, "Name length should not be greater then 30"),
  email: z.email(),
  phoneNumber: z
    .string()
    .length(10, "Phone number should be 10 digit")
    .regex(/^\d+$/, "Only digits allowed"),
});

export type UserDetail = z.infer<typeof userDetail>;

export type User = UserDetail & {id:number}
