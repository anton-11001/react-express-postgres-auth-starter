import { databasePool } from "@/config/index.js";

export const deleteExpiredRefreshTokens = async (): Promise<void> => {
  await databasePool.query(`
    DELETE FROM refresh_tokens
    WHERE expires_at <= NOW()
  `);
};
