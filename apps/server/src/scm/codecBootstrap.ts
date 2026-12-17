/**
 * Codec process gate (N02 / C0 contracts).
 *
 * Intended: optional env `T2CODE_SCM_CODEC` (default off). Distinct from
 * cutover / Fabric-depth / Equality-IR envs. Restart required. Does not invent
 * G11. Does not flip codecAuthorized. Encode helpers must call
 * `assertCodecEncodeAllowed` so env-off refuses encode.
 */
import { EQUALITY_IR_ENV } from "./equalityIrBootstrap.ts";
import { FABRIC_DEPTH_ENV } from "./fabricDepthBootstrap.ts";
import { G10_CUTOVER_ENV } from "./g10Bootstrap.ts";

/** RFC-style production opt-in env key for Codec campaign work. */
export const CODEC_ENV = "T2CODE_SCM_CODEC" as const;

/** RFC gate: is Codec opted in for this process? */
export const isCodecEnabled = (env: NodeJS.ProcessEnv = process.env): boolean => {
  const raw = env[CODEC_ENV];
  if (raw === undefined) return false;
  const normalized = raw.trim().toLowerCase();
  return normalized === "1" || normalized === "true" || normalized === "yes";
};

/** Agent note: Codec env change requires process restart (no hot toggle). */
export const CODEC_REQUIRES_RESTART = true as const;

/** Explicit: Codec env must not reuse prior campaign keys. */
export const CODEC_ENV_DISTINCT =
  CODEC_ENV !== G10_CUTOVER_ENV && CODEC_ENV !== FABRIC_DEPTH_ENV && CODEC_ENV !== EQUALITY_IR_ENV;

/**
 * Refuse encode when Codec env is off.
 *
 * Throws
 * ------
 * Error
 *     When `T2CODE_SCM_CODEC` is not truthy.
 */
export const assertCodecEncodeAllowed = (env: NodeJS.ProcessEnv = process.env): void => {
  if (!isCodecEnabled(env)) {
    throw new Error(
      `Codec encode refused: set ${CODEC_ENV}=1 (restart required); Equality-IR/G10/FD envs do not unlock encode`,
    );
  }
};
