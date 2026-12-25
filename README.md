# zag4

Official JavaScript library for **ZAG4** (*Zone Address Global*).

ZAG4 converts geographic coordinates into reversible 9-character codes in the
canonical `XXXXX-XXXX` format. The algorithm uses base 31 and four decimal
places. Digits beyond the fourth decimal place are rounded during encoding;
altitude is not part of a ZAG4 code.

## Installation

```bash
npm install zag4
```

## Usage

```javascript
import { decode, encode, formatLink } from "zag4";

const code = encode(-15.7938, -47.8827);
// "AQR94-VNF7"

const point = decode(code);
// { lat: -15.7938, lon: -47.8827, formatted: "AQR94-VNF7" }

const url = formatLink(code);
// "https://zag4.me/AQR94-VNF7"
```

The official reference position is `-15.7938, -47.8827`, which produces
`AQR94-VNF7`.

## API

- `encode(lat, lon)`: encodes latitude and longitude as a canonical code.
- `decode(code)`: decodes a code into `{ lat, lon, formatted }`.
- `normalize(code)`: removes whitespace and hyphens and converts the code to uppercase.
- `formatLink(code)`: returns the canonical short URL for a valid code.

## Development

```bash
npm test
npm run check
```

## License

MIT License. See [LICENSE](LICENSE).
