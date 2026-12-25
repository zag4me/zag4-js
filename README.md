# zag4-js

Official JavaScript library for **ZAG4** (*Zone Address Global*).

Encodes coordinates as reversible 9-character `XXXXX-XXXX` codes using Base 31 and four decimal places. Digits beyond the fourth decimal place are ignored during quantization; altitude is not part of the code.

## Installation

```bash
npm install zag4
```

## Example

```javascript
import { encode, decode, formatLink } from "zag4";

const code = encode(-15.7938, -47.8827); // "AQR94-VNF7"
const point = decode("AQR94-VNF7");
const url = formatLink("AQR94-VNF7"); // "https://zag4.me/AQR94-VNF7"
```

The official reference is Brasília Zero Milestone: `@-15.7937902,-47.8827296,878m` is quantized to `-15.7938, -47.8827`, producing `AQR94-VNF7`. Altitude and additional digits are ignored.

## API

- `encode(lat, lon)`: returns the canonical code.
- `decode(code)`: returns `{ lat, lon, formatted }`.
- `normalize(code)`: removes spaces/hyphens and converts to uppercase.
- `formatLink(code)`: returns `https://zag4.me/CODE`.

## Development

```bash
npm test
npm run check
```

MIT License.
