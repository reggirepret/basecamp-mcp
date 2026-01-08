import { createServer, IncomingMessage, ServerResponse } from "http";
import { URL } from "url";
import open from "open";
import { TokenData, saveTokens, getTokens, isTokenExpired } from "./token-store.js";

const OAUTH_AUTHORIZE_URL = "https://launchpad.37signals.com/authorization/new";
const OAUTH_TOKEN_URL = "https://launchpad.37signals.com/authorization/token";
const REDIRECT_URI = "http://localhost:9876/callback";
const CALLBACK_PORT = 9876;

interface OAuthConfig {
  clientId: string;
  clientSecret: string;
}

export class BasecampOAuth {
  private config: OAuthConfig;

  constructor() {
    const clientId = process.env.BASECAMP_CLIENT_ID;
    const clientSecret = process.env.BASECAMP_CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      throw new Error(
        "Missing BASECAMP_CLIENT_ID or BASECAMP_CLIENT_SECRET environment variables. " +
          "Register an app at https://launchpad.37signals.com/integrations"
      );
    }

    this.config = { clientId, clientSecret };
  }

  async getAccessToken(): Promise<string> {
    const tokens = getTokens();

    if (tokens) {
      if (!isTokenExpired(tokens)) {
        return tokens.access_token;
      }
      // Token expired, try to refresh
      try {
        const refreshed = await this.refreshToken(tokens.refresh_token);
        return refreshed.access_token;
      } catch {
        // Refresh failed, need to re-authorize
      }
    }

    // No valid token, need to authorize
    const newTokens = await this.authorize();
    return newTokens.access_token;
  }

  private async authorize(): Promise<TokenData> {
    return new Promise((resolve, reject) => {
      const server = createServer(async (req: IncomingMessage, res: ServerResponse) => {
        try {
          const url = new URL(req.url || "/", `http://localhost:${CALLBACK_PORT}`);

          if (url.pathname === "/callback") {
            const code = url.searchParams.get("code");
            const error = url.searchParams.get("error");

            if (error) {
              res.writeHead(400, { "Content-Type": "text/html" });
              res.end(`<h1>Authorization Failed</h1><p>${error}</p>`);
              server.close();
              reject(new Error(`OAuth error: ${error}`));
              return;
            }

            if (!code) {
              res.writeHead(400, { "Content-Type": "text/html" });
              res.end("<h1>Authorization Failed</h1><p>No code received</p>");
              server.close();
              reject(new Error("No authorization code received"));
              return;
            }

            try {
              const tokens = await this.exchangeCode(code);
              res.writeHead(200, { "Content-Type": "text/html" });
              res.end(
                "<h1>Authorization Successful!</h1>" +
                  "<p>You can close this window and return to Claude Code.</p>" +
                  "<script>setTimeout(() => window.close(), 2000)</script>"
              );
              server.close();
              resolve(tokens);
            } catch (exchangeError) {
              res.writeHead(500, { "Content-Type": "text/html" });
              res.end(`<h1>Token Exchange Failed</h1><p>${exchangeError}</p>`);
              server.close();
              reject(exchangeError);
            }
          } else {
            res.writeHead(404);
            res.end("Not found");
          }
        } catch (err) {
          server.close();
          reject(err);
        }
      });

      server.listen(CALLBACK_PORT, () => {
        const authUrl = new URL(OAUTH_AUTHORIZE_URL);
        authUrl.searchParams.set("type", "web_server");
        authUrl.searchParams.set("client_id", this.config.clientId);
        authUrl.searchParams.set("redirect_uri", REDIRECT_URI);

        console.error(`Opening browser for Basecamp authorization...`);
        console.error(`If browser doesn't open, visit: ${authUrl.toString()}`);

        open(authUrl.toString()).catch(() => {
          console.error(`Please open this URL manually: ${authUrl.toString()}`);
        });
      });

      server.on("error", (err) => {
        reject(new Error(`Failed to start OAuth callback server: ${err.message}`));
      });

      // Timeout after 5 minutes
      setTimeout(() => {
        server.close();
        reject(new Error("OAuth authorization timed out"));
      }, 5 * 60 * 1000);
    });
  }

  private async exchangeCode(code: string): Promise<TokenData> {
    const params = new URLSearchParams({
      type: "web_server",
      client_id: this.config.clientId,
      client_secret: this.config.clientSecret,
      redirect_uri: REDIRECT_URI,
      code,
    });

    const response = await fetch(OAUTH_TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Token exchange failed: ${response.status} ${text}`);
    }

    const data = await response.json();
    const tokens: TokenData = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Date.now() + (data.expires_in || 1209600) * 1000, // Default 14 days
    };

    saveTokens(tokens);
    return tokens;
  }

  private async refreshToken(refreshToken: string): Promise<TokenData> {
    const params = new URLSearchParams({
      type: "refresh",
      client_id: this.config.clientId,
      client_secret: this.config.clientSecret,
      refresh_token: refreshToken,
    });

    const response = await fetch(OAUTH_TOKEN_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params.toString(),
    });

    if (!response.ok) {
      throw new Error(`Token refresh failed: ${response.status}`);
    }

    const data = await response.json();
    const tokens: TokenData = {
      access_token: data.access_token,
      refresh_token: data.refresh_token || refreshToken,
      expires_at: Date.now() + (data.expires_in || 1209600) * 1000,
    };

    saveTokens(tokens);
    return tokens;
  }
}
