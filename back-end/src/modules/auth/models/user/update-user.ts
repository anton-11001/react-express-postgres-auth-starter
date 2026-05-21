import { databasePool } from "@/config/index.js";

import type { UpdateUserInput, UserRow } from "../../types/user.js";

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
        email = LOWER($2),
        first_name = $3,
        last_name = $4,
        updated_at = NOW()
      WHERE id = $1
      RETURNING id, email, first_name, last_name, password_hash, created_at, updated_at
    `,
    [id, input.email, input.firstName, input.lastName],
  );

  if (result.rowCount === 0) {
    return null;
  }

  return mapUserRow(result.rows[0]);
};
