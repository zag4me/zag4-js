export const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export const BASE = 31n;
export const SCALE = 10000;
export const PAYLOAD_LEN = 9;
export const BASE_URL = "https://zag4.me";

const LAT_DIGITS = 7;
const LON_DIGITS = 7;
const COMBINED_LENGTH = LAT_DIGITS + LON_DIGITS;
const MAX_ENCODED_VALUE = BASE ** BigInt(PAYLOAD_LEN);

/** Return the canonical, separator-free representation of a ZAG4 code. */
export function normalize(code) {
  if (typeof code !== "string") {
    throw new TypeError("O código ZAG4 deve ser uma string.");
  }
  return code.replace(/[\s-]/g, "").toUpperCase();
}

function assertCoordinate(value, name, min, max) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError(`${name} deve ser um número finito.`);
  }
  if (value < min || value > max) {
    throw new RangeError("Coordenadas fora dos limites válidos.");
  }
}

function toFixedInteger(value, offset) {
  return BigInt(Math.round((value + offset) * SCALE));
}

export function encode(lat, lon) {
  assertCoordinate(lat, "Latitude", -90, 90);
  assertCoordinate(lon, "Longitude", -180, 180);

  const combined = toFixedInteger(lat, 90).toString().padStart(LAT_DIGITS, "0")
    + toFixedInteger(lon, 180).toString().padStart(LON_DIGITS, "0");
  let value = BigInt(combined);
  if (value >= MAX_ENCODED_VALUE) {
    throw new RangeError("Coordenadas não podem ser representadas em 9 caracteres ZAG4.");
  }

  let payload = "";
  while (value > 0n) {
    payload = ALPHABET[Number(value % BASE)] + payload;
    value /= BASE;
  }
  const padded = payload.padStart(PAYLOAD_LEN, ALPHABET[0]);
  return `${padded.slice(0, 5)}-${padded.slice(5)}`;
}

export function decode(code) {
  const clean = normalize(code);
  if (clean.length !== PAYLOAD_LEN) {
    throw new Error("Código ZAG4 deve ter 9 caracteres.");
  }

  let value = 0n;
  for (const ch of clean) {
    const index = ALPHABET.indexOf(ch);
    if (index === -1) throw new Error(`Caractere inválido: ${ch}`);
    value = value * BASE + BigInt(index);
  }

  const combined = value.toString().padStart(COMBINED_LENGTH, "0");
  const lat = Number(combined.slice(0, LAT_DIGITS)) / SCALE - 90;
  const lon = Number(combined.slice(LAT_DIGITS)) / SCALE - 180;
  if (lat < -90 || lat > 90 || lon < -180 || lon > 180) {
    throw new RangeError("Código decodificado fora dos limites válidos.");
  }
  return {
    lat: Number(lat.toFixed(4)),
    lon: Number(lon.toFixed(4)),
    formatted: `${clean.slice(0, 5)}-${clean.slice(5)}`
  };
}

export function formatLink(code) {
  const { formatted } = decode(code);
  return `${BASE_URL}/${formatted}`;
}
