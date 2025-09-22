// server.js — SuperLista API (Express + CORS) — pronto para local e nuvem (Render)

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ---------- Itens padrão (≈45 itens, 5 por setor) ----------
const defaultItems = [
  // Hortifruti (1–5)
  { id: 1,  name: "Banana prata",        sector: "Hortifruti", unit: "kg", qty: 1.2, price: 6.99, store: "Mercado X", checked: false },
  { id: 2,  name: "Tomate italiano",     sector: "Hortifruti", unit: "kg", qty: 1.0, price: 8.50, store: "Mercado X", checked: false },
  { id: 3,  name: "Maçã fuji",           sector: "Hortifruti", unit: "kg", qty: 1.0, price: 7.99, store: "Mercado Y", checked: false },
  { id: 4,  name: "Cebola",              sector: "Hortifruti", unit: "kg", qty: 1.0, price: 5.49, store: "Mercado Y", checked: false },
  { id: 5,  name: "Batata inglesa",      sector: "Hortifruti", unit: "kg", qty: 2.0, price: 4.99, store: "Mercado X", checked: false },

  // Açougue (6–10)
  { id: 6,  name: "Peito de frango",     sector: "Açougue",    unit: "kg", qty: 1.2, price: 18.90, store: "Mercado X", checked: false },
  { id: 7,  name: "Patinho bovino",      sector: "Açougue",    unit: "kg", qty: 1.0, price: 34.90, store: "Mercado Y", checked: false },
  { id: 8,  name: "Linguiça toscana",    sector: "Açougue",    unit: "kg", qty: 1.0, price: 17.90, store: "Mercado X", checked: false },
  { id: 9,  name: "Carne moída",         sector: "Açougue",    unit: "kg", qty: 1.0, price: 29.90, store: "Mercado X", checked: false },
  { id: 10, name: "Bisteca suína",       sector: "Açougue",    unit: "kg", qty: 1.0, price: 19.90, store: "Mercado Y", checked: false },

  // Padaria (11–15)
  { id: 11, name: "Pão francês",         sector: "Padaria",    unit: "kg", qty: 0.5, price: 16.90, store: "Padaria Z", checked: false },
  { id: 12, name: "Pão de forma",        sector: "Padaria",    unit: "un", qty: 1,   price: 9.90,  store: "Padaria Z", checked: false },
  { id: 13, name: "Bolo simples",        sector: "Padaria",    unit: "un", qty: 1,   price: 19.90, store: "Padaria Z", checked: false },
  { id: 14, name: "Broa de milho",       sector: "Padaria",    unit: "un", qty: 1,   price: 7.90,  store: "Padaria Z", checked: false },
  { id: 15, name: "Rosquinha",           sector: "Padaria",    unit: "un", qty: 1,   price: 6.50,  store: "Padaria Z", checked: false },

  // Laticínios (16–20)
  { id: 16, name: "Leite 1L",            sector: "Laticínios", unit: "un", qty: 3,   price: 4.49,  store: "Mercado X", checked: false },
  { id: 17, name: "Queijo mussarela",    sector: "Laticínios", unit: "kg", qty: 0.3, price: 49.90, store: "Mercado Y", checked: false },
  { id: 18, name: "Iogurte natural",     sector: "Laticínios", unit: "un", qty: 4,   price: 2.99,  store: "Mercado X", checked: false },
  { id: 19, name: "Manteiga 200g",       sector: "Laticínios", unit: "un", qty: 1,   price: 12.90, store: "Mercado X", checked: false },
  { id: 20, name: "Requeijão 200g",      sector: "Laticínios", unit: "un", qty: 1,   price: 8.99,  store: "Mercado X", checked: false },

  // Mercearia (21–25)
  { id: 21, name: "Arroz 5kg",           sector: "Mercearia",  unit: "un", qty: 1,   price: 23.90, store: "Mercado Y", checked: false },
  { id: 22, name: "Feijão 1kg",          sector: "Mercearia",  unit: "un", qty: 2,   price: 7.50,  store: "Mercado X", checked: false },
  { id: 23, name: "Óleo 900ml",          sector: "Mercearia",  unit: "un", qty: 2,   price: 6.99,  store: "Mercado X", checked: false },
  { id: 24, name: "Macarrão 500g",       sector: "Mercearia",  unit: "un", qty: 3,   price: 4.79,  store: "Mercado X", checked: false },
  { id: 25, name: "Açúcar 1kg",          sector: "Mercearia",  unit: "un", qty: 2,   price: 4.49,  store: "Mercado X", checked: false },

  // Limpeza (26–30)
  { id: 26, name: "Detergente",          sector: "Limpeza",    unit: "un", qty: 2,   price: 2.99,  store: "Mercado X", checked: false },
  { id: 27, name: "Sabão em pó 1kg",     sector: "Limpeza",    unit: "un", qty: 1,   price: 12.90, store: "Mercado X", checked: false },
  { id: 28, name: "Amaciante 1L",        sector: "Limpeza",    unit: "un", qty: 1,   price: 9.90,  store: "Mercado X", checked: false },
  { id: 29, name: "Desinfetante 1L",     sector: "Limpeza",    unit: "un", qty: 1,   price: 5.99,  store: "Mercado X", checked: false },
  { id: 30, name: "Esponja multiuso",    sector: "Limpeza",    unit: "un", qty: 3,   price: 1.99,  store: "Mercado X", checked: false },

  // Higiene (31–35)
  { id: 31, name: "Papel higiênico 12un",sector: "Higiene",    unit: "un", qty: 1,   price: 18.90, store: "Mercado Y", checked: false },
  { id: 32, name: "Sabonete",            sector: "Higiene",    unit: "un", qty: 4,   price: 2.49,  store: "Mercado X", checked: false },
  { id: 33, name: "Shampoo 400ml",       sector: "Higiene",    unit: "un", qty: 1,   price: 14.90, store: "Mercado X", checked: false },
  { id: 34, name: "Condicionador 400ml", sector: "Higiene",    unit: "un", qty: 1,   price: 14.90, store: "Mercado X", checked: false },
  { id: 35, name: "Creme dental",        sector: "Higiene",    unit: "un", qty: 2,   price: 5.49,  store: "Mercado X", checked: false },

  // Bebidas (36–40)
  { id: 36, name: "Refrigerante 2L",     sector: "Bebidas",    unit: "un", qty: 1,   price: 9.99,  store: "Mercado X", checked: false },
  { id: 37, name: "Água mineral 1.5L",   sector: "Bebidas",    unit: "un", qty: 6,   price: 2.49,  store: "Mercado X", checked: false },
  { id: 38, name: "Suco de uva 1L",      sector: "Bebidas",    unit: "un", qty: 1,   price: 12.90, store: "Mercado X", checked: false },
  { id: 39, name: "Café 500g",           sector: "Bebidas",    unit: "un", qty: 1,   price: 16.90, store: "Mercado X", checked: false },
  { id: 40, name: "Chá 10 sachês",       sector: "Bebidas",    unit: "un", qty: 1,   price: 5.99,  store: "Mercado X", checked: false },

  // Congelados (41–45)
  { id: 41, name: "Pizza congelada",     sector: "Congelados", unit: "un", qty: 1,   price: 17.90, store: "Mercado X", checked: false },
  { id: 42, name: "Hambúrguer 12un",     sector: "Congelados", unit: "un", qty: 1,   price: 22.90, store: "Mercado X", checked: false },
  { id: 43, name: "Batata palito 1kg",   sector: "Congelados", unit: "un", qty: 1,   price: 18.90, store: "Mercado X", checked: false },
  { id: 44, name: "Lasanha 600g",        sector: "Congelados", unit: "un", qty: 1,   price: 16.90, store: "Mercado X", checked: false },
  { id: 45, name: "Sorvete 2L",          sector: "Congelados", unit: "un", qty: 1,   price: 27.90, store: "Mercado X", checked: false },
];

// Estado atual (mutável em memória)
let items = defaultItems.map(i => ({ ...i }));

// ---------- Endpoints ----------
app.get("/items", (req, res) => {
  res.json(items);
});

app.get("/items/by-sector", (req, res) => {
  const grouped = {};
  for (const it of items) {
    if (!grouped[it.sector]) grouped[it.sector] = [];
    grouped[it.sector].push(it);
  }
  res.json(grouped);
});

app.post("/items/:id/toggle", (req, res) => {
  const id = Number(req.params.id);
  const idx = items.findIndex(i => Number(i.id) === id);
  if (idx === -1) return res.status(404).json({ error: "Item não encontrado" });
  items[idx] = { ...items[idx], checked: !items[idx].checked };
  res.json(items[idx]);
});

app.post("/items/reset", (req, res) => {
  items = defaultItems.map(i => ({ ...i }));
  res.json({ ok: true, count: items.length });
});

// (opcional) healthcheck
app.get("/health", (req, res) => res.json({ ok: true, count: items.length }));

// ---------- Start ----------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API on ${PORT}`));
