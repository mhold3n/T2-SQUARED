/**
 * Codec C0 bootstrap gate tests.
 */
import { assert, describe, it } from "@effect/vitest";

import { EQUALITY_IR_ENV } from "./equalityIrBootstrap.ts";
import { FABRIC_DEPTH_ENV } from "./fabricDepthBootstrap.ts";
import { G10_CUTOVER_ENV } from "./g10Bootstrap.ts";
import {
  CODEC_ENV,
  CODEC_ENV_DISTINCT,
  CODEC_REQUIRES_RESTART,
  assertCodecEncodeAllowed,
  isCodecEnabled,
} from "./codecBootstrap.ts";

describe("Codec C0 bootstrap", () => {
  it("CODEC env key is distinct from cutover, FD, and EQIR", () => {
    assert.equal(CODEC_ENV, "T2CODE_SCM_CODEC");
    assert.equal(CODEC_ENV_DISTINCT, true);
    assert.notEqual(CODEC_ENV, G10_CUTOVER_ENV);
    assert.notEqual(CODEC_ENV, FABRIC_DEPTH_ENV);
    assert.notEqual(CODEC_ENV, EQUALITY_IR_ENV);
    assert.equal(CODEC_REQUIRES_RESTART, true);
  });

  it("isCodecEnabled reads truthy tokens only", () => {
    assert.equal(isCodecEnabled({}), false);
    assert.equal(isCodecEnabled({ [CODEC_ENV]: "0" }), false);
    assert.equal(isCodecEnabled({ [CODEC_ENV]: "1" }), true);
  });

  it("assertCodecEncodeAllowed refuses when env off", () => {
    assert.throws(() => assertCodecEncodeAllowed({}), /Codec encode refused/);
    assertCodecEncodeAllowed({ [CODEC_ENV]: "true" });
  });
});
