/**
 * Equality-IR EQ0 bootstrap gate tests.
 */
import { assert, describe, it } from "@effect/vitest";

import { FABRIC_DEPTH_ENV } from "./fabricDepthBootstrap.ts";
import { G10_CUTOVER_ENV } from "./g10Bootstrap.ts";
import {
  EQUALITY_IR_ENV,
  EQUALITY_IR_ENV_DISTINCT,
  EQUALITY_IR_REQUIRES_RESTART,
  isEqualityIrEnabled,
} from "./equalityIrBootstrap.ts";

describe("Equality-IR EQ0 bootstrap", () => {
  it("EQIR env key is distinct from cutover and Fabric-depth", () => {
    assert.equal(EQUALITY_IR_ENV, "T2CODE_SCM_EQUALITY_IR");
    assert.equal(EQUALITY_IR_ENV_DISTINCT, true);
    assert.notEqual(EQUALITY_IR_ENV, G10_CUTOVER_ENV);
    assert.notEqual(EQUALITY_IR_ENV, FABRIC_DEPTH_ENV);
    assert.equal(EQUALITY_IR_REQUIRES_RESTART, true);
  });

  it("isEqualityIrEnabled reads truthy tokens only", () => {
    assert.equal(isEqualityIrEnabled({}), false);
    assert.equal(isEqualityIrEnabled({ [EQUALITY_IR_ENV]: "0" }), false);
    assert.equal(isEqualityIrEnabled({ [EQUALITY_IR_ENV]: "1" }), true);
    assert.equal(isEqualityIrEnabled({ [EQUALITY_IR_ENV]: "TRUE" }), true);
  });
});
