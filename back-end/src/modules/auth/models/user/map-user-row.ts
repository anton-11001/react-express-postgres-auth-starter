import type { UserRow } from "../../types/user.js";

export interface DatabaseUserRow {
  created_at: Date;
  email: string;
  first_name: string;
  id: string;
  last_name: string;
  password_hash: string;
  updated_at: Date;
}

export const mapUserRow = (row: DatabaseUserRow): UserRow => ({
  createdAt: row.created_at,
  email: row.email,
  firstName: row.first_name,
  id: row.id,
  lastName: row.last_name,
  passwordHash: row.password_hash,
  updatedAt: row.updated_at,
});
