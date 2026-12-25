import test from "node:test";
import assert from "node:assert/strict";
import { decode, encode, formatLink, normalize } from "../src/zag4.js";

test("preserva o vetor oficial", () => {
  assert.equal(encode(-15.7938, -47.8827), "AQR94-VNF7");
  assert.deepEqual(decode("AQR94-VNF7"), {
    lat: -15.7938,
    lon: -47.8827,
    formatted: "AQR94-VNF7"
  });
});

test("normaliza cÃ³digo formatado e minÃºsculo", () => {
  assert.equal(normalize(" aqr94 - vnf7 "), "AQR94VNF7");
  assert.equal(decode("aQr94-vnf7").formatted, "AQR94-VNF7");
});

test("ignora dígitos além de quatro casas decimais", () => {
  assert.equal(encode(-15.7937902, -47.8827296), "AQR94-VNF7");
  assert.equal(encode(-15.7938, -47.8827), "AQR94-VNF7");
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

test("rejeita entradas invÃ¡lidas", () => {
  for (const [lat, lon] of [[NaN, 0], [Infinity, 0], [0, -181], [91, 0]]) {
    assert.throws(() => encode(lat, lon));
  }
  assert.throws(() => normalize(null), TypeError);
  assert.throws(() => decode("AQR94-2KFO"));
  assert.throws(() => decode("curto"));
});

test("gera link curto canÃ´nico", () => {
  assert.equal(formatLink("aQr94-vnf7"), "https://zag4.me/AQR94-VNF7");
});

