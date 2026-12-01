import { site } from "@/config/site";

/**
 * Builds a safe mailto: link to the official business email ONLY.
 * Subject and body are URL-encoded; line breaks use CRLF per RFC 6068.
 */
export function buildMailto(subject: string, body?: string): string {
  const enc = (s: string) => encodeURIComponent(s.replace(/\r?\n/g, "\r\n"));
  const params = [`subject=${enc(subject)}`];
  if (body) params.push(`body=${enc(body)}`);
  return `mailto:${site.contactEmail}?${params.join("&")}`;
}
