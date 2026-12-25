import test from "node:test";
import assert from "node:assert/strict";
import { decode, encode, formatLink, normalize } from "../src/zag4.js";

test("preserva o vetor oficial", () => {
  assert.equal(encode(-7.8532, -35.2602), "BNKY7-2KFN");
  assert.deepEqual(decode("BNKY7-2KFN"), {
    lat: -7.8532,
    lon: -35.2602,
    formatted: "BNKY7-2KFN"
  });
});

test("normaliza código formatado e minúsculo", () => {
  assert.equal(normalize(" bnky7 - 2kfn "), "BNKY72KFN");
  assert.equal(decode("bnky7-2kfn").formatted, "BNKY7-2KFN");
});

test("arredonda para quatro casas e aceita limites", () => {
  assert.deepEqual(decode(encode(-90, 180)), {
    lat: -90, lon: 180, formatted: encode(-90, 180)
  });
  assert.deepEqual(decode(encode(90, -180)), {
    lat: 90, lon: -180, formatted: encode(90, -180)
  });
  assert.deepEqual(decode(encode(1.23456, 2.34567)), {
    lat: 1.2346, lon: 2.3457, formatted: encode(1.23456, 2.34567)
  });
});

test("rejeita entradas inválidas", () => {
  for (const [lat, lon] of [[NaN, 0], [Infinity, 0], [0, -181], [91, 0]]) {
    assert.throws(() => encode(lat, lon));
  }
  assert.throws(() => normalize(null), TypeError);
  assert.throws(() => decode("BNKY7-2KFO"));
  assert.throws(() => decode("curto"));
});

test("gera link curto canônico", () => {
  assert.equal(formatLink("bnky7-2kfn"), "https://zag4.me/BNKY7-2KFN");
});
