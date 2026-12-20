const configuredApiUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

const config = {
  apiBaseUrl: configuredApiUrl || "https://tech-store-api-hvcy.onrender.com",
  nextAuthUrl: process.env.NEXTAUTH_URL || "https://tech-store-web-w0de.onrender.com",
};

export default config;
