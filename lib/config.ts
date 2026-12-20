const configuredApiUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

const config = {
  // Keep the live API as the production fallback. Render can still override it
  // with NEXT_PUBLIC_API_BASE_URL for staging or local development.
  apiBaseUrl: (configuredApiUrl || "https://tech-store-api-hvcy.onrender.com").replace(/\\/+$/, ""),
  nextAuthUrl: process.env.NEXTAUTH_URL || "https://tech-store-web-w0de.onrender.com",
};

export default config;
