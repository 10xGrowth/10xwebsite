/**
 * Generates the correct redirect URL for authentication flows.
 * Handles both local development (localhost) and production environments.
 * 
 * @param appDomain The domain configured for the app (e.g., '10xgrowth.com')
 * @param path The path to redirect to (e.g., '/reset-password' or '/dashboard')
 * @returns A full URL with protocol
 */
export function getAuthRedirectURL(appDomain: string, path: string): string {
  // Ensure path starts with /
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  // Priority 1: Handle Local Development
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    // Redirect back to the exact localhost port we are currently on
    return `${window.location.origin}${normalizedPath}`;
  }

  // Priority 2: Handle Production domains
  // We use https for all production redirects
  return `https://${appDomain}${normalizedPath}`;
}
