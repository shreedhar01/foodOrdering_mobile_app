import { CreateOrderValidation } from "@/validations/order.validation";
import { db } from "..";
import { food } from "../schema";
import { eq, sql } from "drizzle-orm";

export async function createOrder(data: CreateOrderValidation) {
  try {
    const result = await db
      .insert(food)
      .values(data)
      .onConflictDoUpdate({
        target: food.name,
        set: {
          quantity: sql`${food.quantity} + ${data.quantity}`,
        },
      });
    console.log("Upsert success", result);
  } catch (error) {
    console.error("Upsert failed", error);
  }
}
