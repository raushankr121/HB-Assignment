export const AUTHORIZED_DOMAIN = 'zohomail.in';

/**
 * Validates whether an email belongs strictly to the authorized @zohomail.in corporate domain.
 *
 * Requirements:
 * - Normalizes email to lowercase and trims whitespace.
 * - Enforces exact '@zohomail.in' domain match (case-insensitive).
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
  'Access restricted. Please login using your official @zohomail.in account.';
