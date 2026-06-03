import {
  CartItem,
  CreateOrderValidation,
} from "@/validations/order.validation";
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
  return await db.select().from(food);
}

export async function editOrder(data: CartItem[]) {
  return await db.transaction(async (trx) => {
    for (const item of data) {
      await trx
        .update(food)
        .set({ quantity: item.quantity })
        .where(eq(food.id, item.id));
    }
  });
}
