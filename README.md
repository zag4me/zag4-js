# zag4-js

Biblioteca JavaScript oficial do **ZAG4** (*Zone Address Global* â€” `https://zag4.me`).

Codifica coordenadas em cÃ³digos de 9 caracteres no formato `XXXXX-XXXX`, usando o algoritmo reversÃ­vel oficial. NÃ£o hÃ¡ checksum; o cÃ³digo deve ser tratado como identificador de localizaÃ§Ã£o aproximada em quatro casas decimais.

## InstalaÃ§Ã£o

```bash
npm install zag4
```

## Exemplo rÃ¡pido

```javascript
import { encode, decode, formatLink } from "zag4";

const code = encode(-15.7938, -47.8827); // "AQR94-VNF7"
const point = decode("AQR94-VNF7");     // { lat: -15.7938, lon: -47.8827, formatted: "AQR94-VNF7" }
const url = formatLink("AQR94-VNF7");   // "https://zag4.me/AQR94-VNF7"
```

`decode` aceita cÃ³digos minÃºsculos e com ou sem hÃ­fen. `encode` arredonda a entrada para quatro casas decimais antes da codificaÃ§Ã£o.

## API

- `encode(lat, lon)` â€” retorna o cÃ³digo canÃ´nico; aceita latitude `[-90, 90]` e longitude `[-180, 180]`.
- `decode(code)` â€” retorna `{ lat, lon, formatted }`; lanÃ§a erro para cÃ³digo invÃ¡lido.
- `normalize(code)` â€” remove espaÃ§os/hÃ­fens e converte para maiÃºsculas.
- `formatLink(code)` â€” retorna o link curto `https://zag4.me/CODIGO`.
- Constantes exportadas: `ALPHABET`, `BASE`, `SCALE`, `PAYLOAD_LEN` e `BASE_URL`.

## Desenvolvimento

```bash
npm test
npm run check
```

O vetor oficial Ã© `encode(-15.7938, -47.8827) === "AQR94-VNF7"`.

