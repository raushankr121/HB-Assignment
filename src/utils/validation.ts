export const AUTHORIZED_DOMAIN = 'hbplus.fit';

/**
 * Validates whether an email belongs strictly to the authorized @hbplus.fit corporate domain.
 *
 * Requirements:
 * - Normalizes email to lowercase and trims whitespace.
 * - Enforces exact '@hbplus.fit' domain match.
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

  // Exact domain match — reject subdomains (sub.hbplus.fit) or suffixes (hbplus.fit.attacker.com)
  return domain === AUTHORIZED_DOMAIN;
};

export const UNAUTHORIZED_DOMAIN_ERROR =
  'Access restricted. Please login using your official @hbplus.fit account.';
