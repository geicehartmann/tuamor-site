# Tuamor

> **© 2026 Victor Hugo Pereira Hartmann e Geice Cristina Correa Hartmann. Todos os direitos reservados.**
> Código público apenas para avaliação acadêmica. É proibido copiar, modificar, distribuir ou usar comercialmente este projeto, a marca TuAmor ou o mascote João-de-barro sem autorização por escrito. Veja [LICENSE](LICENSE).


Workspace da landing page Tuamor e do serviço que recebe inscrições para a lista de espera.

## Estrutura

- `artifacts/tuamor` — landing page em React e Vite.
- `artifacts/api-server` — API Express para inscrições.
- `lib/api-spec`, `lib/api-client-react`, `lib/api-zod` e `lib/db` — contratos, cliente e acesso ao PostgreSQL compartilhados.

## Requisitos

- Node.js 24
- pnpm
- PostgreSQL acessível pela variável de ambiente `DATABASE_URL`

Não versione arquivos `.env`, credenciais nem dados de leads. Configure variáveis sensíveis no ambiente de execução.

## Desenvolvimento

Na raiz do workspace:

```sh
pnpm install
pnpm --filter @workspace/api-server run dev
```

Em outro terminal, inicie a landing page:

```sh
pnpm --filter @workspace/tuamor run dev
```

Para validar os tipos:

```sh
pnpm run typecheck
```
