import { UserDetail } from "@/validations/userDetail.validation";
import { db } from "..";
import { users } from "../schema";

export async function createUser(data: UserDetail) {
  return await db.insert(users).values(data);
}
