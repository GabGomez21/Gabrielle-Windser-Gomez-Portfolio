const appJson = require("./app.json");

/**
 * Dynamic Expo config wrapper around app.json.
 *
 * - Locally & on root domains (e.g., https://<user>.github.io): EXPO_PUBLIC_BASE_URL is unset,
 *   so routes and assets resolve from `/`.
 * - On GitHub Pages project repos (e.g., https://<user>.github.io/<repo-name>):
 *   GitHub Actions sets EXPO_PUBLIC_BASE_URL="/<repo-name>" so all static assets
 *   (`/_expo/static/...`) and Expo Router `<Link>` URLs resolve with the repo prefix.
 */
module.exports = () => {
  const rawBaseUrl = (process.env.EXPO_PUBLIC_BASE_URL || "").trim();
  const normalizedBaseUrl =
    rawBaseUrl && rawBaseUrl !== "/"
      ? `/${rawBaseUrl.replace(/^\/+|\/+$/g, "")}`
      : undefined;

  return {
    ...appJson.expo,
    experiments: {
      ...appJson.expo.experiments,
      ...(normalizedBaseUrl ? { baseUrl: normalizedBaseUrl } : {}),
    },
  };
};
