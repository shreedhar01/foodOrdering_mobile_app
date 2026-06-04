import { integer, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

export const food = sqliteTable("food", {
  id: integer().primaryKey({autoIncrement:true}),
  name: text().notNull(),
  quantity: integer().notNull(),
  price: integer().notNull(),
  img: text().notNull()
},(table)=>[
  uniqueIndex("name_idx").on(table.name)
]);

export const users = sqliteTable("users", {
  id: integer().primaryKey(),
  fullName: text("full_name").notNull(),
  email: text().unique(),
  phoneNumber: text("phone_number"),
  profileImage:text("profile_image").notNull()
});
