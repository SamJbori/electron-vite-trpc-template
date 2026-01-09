import dotenv from "dotenv";

dotenv.config();
const PORT = process.env.PORT;
if (!PORT) throw new Error("PORT env variable is not set");

// Checks if you are in development mode
export function isDev(): boolean {
  return process.env.NODE_ENV == "development";
}
