# Migrar Paginação Offset para Cursor em Tabela Grande

## Objetivo

Endpoint com OFFSET 50000 que demora 2s. Migre para cursor-based: ID como cursor, query com WHERE id > cursor em vez de OFFSET.

## Como resolver

1. Leia os comentários `// BUG:` ou `// TODO:` no código
2. Corrija os problemas identificados
3. Teste com `npm start`
4. Faça commit e push da solução

## Teste local

```bash
npm install
npm start
```
