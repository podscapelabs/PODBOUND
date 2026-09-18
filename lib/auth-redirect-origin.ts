const PODBOUND_APEX = "podbound.net";
const PODBOUND_CANONICAL_ORIGIN = "https://www.podbound.net";

function parsedOrigin(value: string | undefined) {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export function authRedirectOrigin(requestOrigin: string, configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL) {
  const request = parsedOrigin(requestOrigin);
  const configured = parsedOrigin(configuredSiteUrl);

  if (request && new URL(request).hostname === PODBOUND_APEX) return PODBOUND_CANONICAL_ORIGIN;
  if (configured && new URL(configured).hostname === PODBOUND_APEX) return PODBOUND_CANONICAL_ORIGIN;
  return configured || request || PODBOUND_CANONICAL_ORIGIN;
}
