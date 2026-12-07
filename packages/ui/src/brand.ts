/**
 * Brand artwork paths, shared by components on both sides of the client
 * boundary. A plain module with no 'use client' — a constant exported from a
 * client component file becomes a client reference and cannot be read by a
 * server component such as the Footer.
 *
 * Paths are served from `apps/web/public`.
 */

/**
 * The one ECLA logotype, used by the header and the footer. Its red reads on
 * both the wheat header and the Eerie Black footer, so there is no separate
 * negative treatment to keep in step. Vector, so it stays crisp at any density.
 */
export const LOGO_SRC = '/brand/logo/logo-ecla.svg';

/** The logotype's intrinsic size — 101 × 32. */
export const LOGO_WIDTH = 101;
export const LOGO_HEIGHT = 32;

/**
 * The three cultural motifs scattered across the site as a background theme.
 * See `PageMotifs`.
 */
export const MOTIF_SRCS = [
  '/brand/motifs/lion.png',
  '/brand/motifs/sun.png',
  '/brand/motifs/jebena.png',
] as const;
