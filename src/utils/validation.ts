/**
 * Corporate Domain Configuration
 * Currently set to 'zohomail.in' for verification per user requirement.
 * Set EXPO_PUBLIC_AUTHORIZED_DOMAIN in .env or update this constant to 'hbplus.fit' when ready.
 */
export const AUTHORIZED_DOMAIN =
  process.env.EXPO_PUBLIC_AUTHORIZED_DOMAIN || 'zohomail.in';

/**
 * Validates whether an email belongs strictly to the authorized corporate domain.
 *
 * Requirements:
 * - Normalizes email to lowercase and trims whitespace.
 * - Enforces exact domain match (case-insensitive).
 * - Rejects any other domains (gmail.com, yahoo.com, attacker subdomains).
 * - Avoids simple substring matching to prevent domain spoofing.
 */
export const isAuthorizedEmail = (email?: string | null): boolean => {
  if (!email || typeof email !== 'string') {
    return false;
  }

  const normalized = email.trim().toLowerCase();

  // Basic structure check: must have exactly one '@' separating user and domain
  const parts = normalized.split('@');
  if (parts.length !== 2) {
    return false;
  }

  const [username, domain] = parts;

  // Username must not be empty
  if (!username || username.length === 0) {
    return false;
  }

  // Exact domain match — case-insensitive comparison
  return domain === AUTHORIZED_DOMAIN.toLowerCase();
};

export const UNAUTHORIZED_DOMAIN_ERROR =
  `Access restricted. Please login using your official @${AUTHORIZED_DOMAIN} account.`;
