import { databasePool } from "@/config/index.js";

import type { UserRow } from "../../types/user.js";

import { mapUserRow } from "./map-user-row.js";

type DatabaseUserRow = Parameters<typeof mapUserRow>[0];

export const findUserByEmail = async (
  email: string,
): Promise<null | UserRow> => {
  const result = await databasePool.query<DatabaseUserRow>(
    `
      SELECT id, email, first_name, last_name, password_hash, created_at, updated_at
      FROM users
      WHERE email = LOWER($1)
      LIMIT 1
    `,
    [email],
  );

  if (result.rowCount === 0) {
    return null;
  }

  return mapUserRow(result.rows[0]);
};
