import { databasePool } from "@/config/index.js";

export const deleteUserById = async (id: string): Promise<boolean> => {
  const result = await databasePool.query(
    `
      DELETE FROM users
      WHERE id = $1
    `,
    [id],
  );

  return result.rowCount === 1;
};
