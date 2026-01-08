import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { homedir } from "os";
import { join } from "path";

export interface TokenData {
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

const TOKEN_DIR = join(homedir(), ".basecamp-mcp");
const TOKEN_FILE = join(TOKEN_DIR, "tokens.json");

export function getTokens(): TokenData | null {
  try {
    if (!existsSync(TOKEN_FILE)) {
      return null;
    }
    const data = readFileSync(TOKEN_FILE, "utf-8");
    return JSON.parse(data) as TokenData;
  } catch {
    return null;
  }
}

export function saveTokens(tokens: TokenData): void {
  if (!existsSync(TOKEN_DIR)) {
    mkdirSync(TOKEN_DIR, { recursive: true, mode: 0o700 });
  }
  writeFileSync(TOKEN_FILE, JSON.stringify(tokens, null, 2), { mode: 0o600 });
}

export function clearTokens(): void {
  try {
    if (existsSync(TOKEN_FILE)) {
      writeFileSync(TOKEN_FILE, "");
    }
  } catch {
    // Ignore errors
  }
}

export function isTokenExpired(tokens: TokenData): boolean {
  // Consider expired if less than 5 minutes remaining
  return Date.now() >= tokens.expires_at - 5 * 60 * 1000;
}
