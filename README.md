# MOZ FINANCE: website

Site institucional da MOZ FINANCE, feito em [Astro](https://astro.build) com TypeScript. O resultado é HTML estático, que pode ser alojado em qualquer servidor.

## Correr localmente

Requer Node.js 22.23.4 ou superior.

```sh
npm install
npm run dev       # desenvolvimento, em http://localhost:4321
npm run build     # verifica os tipos e gera o site em dist/
npm run preview   # serve o conteúdo de dist/
```

## Onde mudar o quê

| O quê | Onde |
| --- | --- |
| Textos dos serviços, contactos e menu | `src/data/site.ts` |
| Restantes textos | `src/components/*.astro` |
| Cores, letra e espaçamento | `src/styles/tokens.css` |
| Logótipo (vetorial) | `src/components/mark.ts` e `wordmark.ts` |
| Regras do formulário | `src/scripts/contact-form.ts` |

## Formulário de contacto

Sem configuração, o formulário prepara a mensagem e abre o e-mail do visitante, com envio para `geral@mozfinance.co.mz`.

Para receber os pedidos diretamente, defina `PUBLIC_FORM_ENDPOINT` antes de gerar o site (ver `.env.example`). O endereço recebe um `POST` em JSON com `nome`, `telefone`, `email` e `mensagem`, e deve responder com um código 2xx. Se estiver noutro domínio, tem de permitir CORS. A variável é pública: não coloque nela palavras-passe nem chaves.

## Publicação

Publique o conteúdo de `dist/`. O servidor deve responder com `404.html` e o código 404 quando a página não existe.

## Créditos

- Fotografia: [Praça da Independência, Maputo 2025](https://commons.wikimedia.org/wiki/File:Pra%C3%A7a_da_Independ%C3%AAncia,_Maputo_2025.jpg), de Salazar Sérgio, CC BY-SA 4.0, recortada e redimensionada. O crédito na página é obrigatório.
- Letra: Red Hat Display e Red Hat Text, licença SIL OFL 1.1.
