import z from "zod";

export const createOrderValidation = z.object({
  name: z
    .string()
    .min(4, "length of name should be greater then 4")
    .max(50, "length of name should be less then 50"),
  price: z.number().nonnegative(),
  quantity: z.number().nonnegative(),
  img: z.string(),
});

export type CreateOrderValidation = z.infer<typeof createOrderValidation>;

export type CartItem = CreateOrderValidation & {id:number}
