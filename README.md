# zag4-js

Biblioteca JavaScript oficial do **ZAG4** (*Zone Address Global*).

Codifica coordenadas em códigos reversíveis de 9 caracteres no formato `XXXXX-XXXX`, usando Base 31 e quatro casas decimais. Dígitos além da quarta casa são ignorados pela quantização; altitude não participa do código.

## Instalação

```bash
npm install zag4
```

## Exemplo

```javascript
import { encode, decode, formatLink } from "zag4";

const code = encode(-15.7938, -47.8827); // "AQR94-VNF7"
const point = decode("AQR94-VNF7");
const url = formatLink("AQR94-VNF7"); // "https://zag4.me/AQR94-VNF7"
```

A referência oficial é o Marco Zero de Brasília: `@-15.7937902,-47.8827296,878m` é quantificada para `-15.7938, -47.8827`, produzindo `AQR94-VNF7`. A altitude e os dígitos adicionais são ignorados.

## API

- `encode(lat, lon)`: retorna o código canônico.
- `decode(code)`: retorna `{ lat, lon, formatted }`.
- `normalize(code)`: remove espaços/hífens e converte para maiúsculas.
- `formatLink(code)`: retorna `https://zag4.me/CODIGO`.

## Desenvolvimento

```bash
npm test
npm run check
```

Licença MIT.
