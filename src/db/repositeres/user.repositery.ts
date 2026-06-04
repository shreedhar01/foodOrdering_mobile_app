import { UserDetail } from "@/validations/userDetail.validation";
import { db } from "..";
import { users } from "../schema";

export async function createUser(data: UserDetail) {
  return await db.insert(users).values(data);
}

export async function getUser() {
  const [user] = await db.select().from(users).limit(1);
  if(!user){
    // throw new Error("User doesn't Exist")
    return null
  }
  return user
}
