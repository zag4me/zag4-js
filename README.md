# zag4-js

Biblioteca JavaScript oficial do **ZAG4** (*Zone Address Global* — `https://zag4.me`).

Codifica coordenadas em códigos de 9 caracteres no formato `XXXXX-XXXX`, usando o algoritmo reversível oficial. Não há checksum; o código deve ser tratado como identificador de localização aproximada em quatro casas decimais.

## Instalação

```bash
npm install zag4
```

## Exemplo rápido

```javascript
import { encode, decode, formatLink } from "zag4";

const code = encode(-7.8532, -35.2602); // "BNKY7-2KFN"
const point = decode("BNKY7-2KFN");     // { lat: -7.8532, lon: -35.2602, formatted: "BNKY7-2KFN" }
const url = formatLink("BNKY7-2KFN");   // "https://zag4.me/BNKY7-2KFN"
```

`decode` aceita códigos minúsculos e com ou sem hífen. `encode` arredonda a entrada para quatro casas decimais antes da codificação.

## API

- `encode(lat, lon)` — retorna o código canônico; aceita latitude `[-90, 90]` e longitude `[-180, 180]`.
- `decode(code)` — retorna `{ lat, lon, formatted }`; lança erro para código inválido.
- `normalize(code)` — remove espaços/hífens e converte para maiúsculas.
- `formatLink(code)` — retorna o link curto `https://zag4.me/CODIGO`.
- Constantes exportadas: `ALPHABET`, `BASE`, `SCALE`, `PAYLOAD_LEN` e `BASE_URL`.

## Desenvolvimento

```bash
npm test
npm run check
```

O vetor oficial é `encode(-7.8532, -35.2602) === "BNKY7-2KFN"`.
