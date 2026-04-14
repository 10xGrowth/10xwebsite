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

  // If we are on localhost, use the current origin
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    return `${window.location.origin}${normalizedPath}`;
  }

  // Otherwise, use the configured app domain
  // We use https because production apps should always be on https
  return `https://${appDomain}${normalizedPath}`;
}
