/**
 * Equality-IR process gate (EQ0 contracts).
 *
 * Intended: optional env `T2CODE_SCM_EQUALITY_IR` (default off). Distinct from
 * `T2CODE_SCM_G10_CUTOVER` and `T2CODE_SCM_FABRIC_DEPTH`. Toggling requires
 * process restart (G10 Layer parity) — no hot toggle. Does not unlock codec.
 * Does not invent G11. Does not flip equalityIrAuthorized.
 */
import { FABRIC_DEPTH_ENV } from "./fabricDepthBootstrap.ts";
import { G10_CUTOVER_ENV } from "./g10Bootstrap.ts";

/**
 * RFC-style production opt-in env key for Equality-IR campaign work.
 *
 * Agent: truthy "1" / "true" / "yes" (case-insensitive) ⇒ present.
 */
export const EQUALITY_IR_ENV = "T2CODE_SCM_EQUALITY_IR" as const;

/**
 * RFC gate: is Equality-IR opted in for this process?
 */
export const isEqualityIrEnabled = (env: NodeJS.ProcessEnv = process.env): boolean => {
  const raw = env[EQUALITY_IR_ENV];
  if (raw === undefined) return false;
  const normalized = raw.trim().toLowerCase();
  return normalized === "1" || normalized === "true" || normalized === "yes";
};

/** Agent note: EQIR env change requires process restart (no hot toggle). */
export const EQUALITY_IR_REQUIRES_RESTART = true as const;

/** Explicit: EQIR env must not reuse G10 cutover or Fabric-depth keys. */
export const EQUALITY_IR_ENV_DISTINCT =
  EQUALITY_IR_ENV !== G10_CUTOVER_ENV && EQUALITY_IR_ENV !== FABRIC_DEPTH_ENV;
