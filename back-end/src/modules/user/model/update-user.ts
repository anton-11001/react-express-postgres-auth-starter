import { databasePool } from "@/config/index.js";

import type { UpdateUserInput, UserRow } from "../types.js";

import { mapUserRow } from "./map-user-row.js";

type DatabaseUserRow = Parameters<typeof mapUserRow>[0];

export const updateUser = async (
  id: string,
  input: UpdateUserInput,
): Promise<null | UserRow> => {
  const result = await databasePool.query<DatabaseUserRow>(
    `
      UPDATE users
      SET
        email = COALESCE($2, email),
        first_name = COALESCE($3, first_name),
        last_name = COALESCE($4, last_name),
        updated_at = NOW()
      WHERE id = $1
      RETURNING id, email, first_name, last_name, password_hash, created_at, updated_at
    `,
    [id, input.email ?? null, input.firstName ?? null, input.lastName ?? null],
  );

  if (result.rowCount === 0) {
    return null;
  }

  return mapUserRow(result.rows[0]);
};
