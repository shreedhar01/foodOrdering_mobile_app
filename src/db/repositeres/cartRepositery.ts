import { CreateOrderValidation } from "@/validations/order.validation";
import { db } from "..";
import { food } from "../schema";
import { eq, sql } from "drizzle-orm";

export async function createOrder(data: CreateOrderValidation) {
  return await db
    .insert(food)
    .values(data)
    .onConflictDoUpdate({
      target: food.name,
      set: {
        quantity: sql`${food.quantity} + ${data.quantity}`,
      },
    });
}

export async function getOrder() {
  const data = await db.select().from(food);
  return data;
}
