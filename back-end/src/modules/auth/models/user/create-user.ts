import { databasePool } from "@/config/index.js";

import type { CreateUserInput, UserRow } from "../../types/user.js";

import { mapUserRow } from "./map-user-row.js";

type DatabaseUserRow = Parameters<typeof mapUserRow>[0];

export const createUser = async (input: CreateUserInput): Promise<UserRow> => {
  const result = await databasePool.query<DatabaseUserRow>(
    `
      INSERT INTO users (email, first_name, last_name, password_hash)
      VALUES (LOWER($1), $2, $3, $4)
      RETURNING id, email, first_name, last_name, password_hash, created_at, updated_at
    `,
    [input.email, input.firstName, input.lastName, input.passwordHash],
  );

  if (result.rowCount !== 1) {
    throw new Error("Failed to create user");
  }

  return mapUserRow(result.rows[0]);
};
