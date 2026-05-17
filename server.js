const express = require('express');
const app = express();
app.use(express.json());

// Simula tabela grande com 100k registros
const registros = Array.from({ length: 100000 }, (_, i) => ({
  id: i + 1,
  titulo: 'Item ' + (i + 1),
  valor: +(Math.random() * 1000).toFixed(2),
  createdAt: new Date(Date.now() - i * 60000).toISOString(),
}));

// BUG: paginação offset — OFFSET 50000 varre 50000 linhas desnecessariamente
app.get('/itens/offset', (req, res) => {
  const page = Math.max(1, +(req.query.page || 1));
  const limit = Math.min(+(req.query.limit || 20), 100);
  const offset = (page - 1) * limit;
  
  // Em banco real: SELECT * FROM itens LIMIT 20 OFFSET 50000 (lento!)
  const itens = registros.slice(offset, offset + limit);
  res.json({ data: itens, page, limit });
});

// TODO: implementar GET /itens com cursor-based pagination
// Parâmetros: ?cursor=<id>&limit=20
// Retornar: { data: [...], nextCursor: <id_do_ultimo> | null }

app.listen(3000);
