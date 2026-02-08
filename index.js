// INTRODUÇÃO-2 AO EXPRESS - WEB API

const express = require('express');
const app = express();
const port = 3000;

// Middleware para permitir JSON no body
app.use(express.json());

// Simulação de banco de dados (NoSQL)
let produtos = [
  { _id: 1, nome: 'Tijolo', qtdeEstoque: 1000, preco: 0.90 },
  { _id: 2, nome: 'Cimento', qtdeEstoque: 200, preco: 25.00 },
];

// Classe Produto
class Produto {
  constructor(id, nome, qtdeEstoque, preco) {
    this._id = id;
    this.nome = nome;
    this.qtdeEstoque = qtdeEstoque;
    this.preco = preco;
  }
}

/* ================= ROTAS DA API ================= */

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    apiName: 'Catálogo de Produtos!',
    greetingMessage: 'Bem-Vindo!',
  });
});

/* ================= CRUD DE PRODUTOS ================= */

// CREATE - Criar produto
app.post('/produtos', (req, res) => {
  try {
    if (req.body.nome) {
      const { nome, qtdeEstoque, preco } = req.body;

      const id =
        produtos.length > 0
          ? produtos[produtos.length - 1]._id + 1
          : 1;

      const novoProduto = new Produto(id, nome, qtdeEstoque, preco);
      produtos.push(novoProduto);

      res.json({ message: 'Produto cadastrado com sucesso!' });
    } else {
      res.json({
        message: 'Dados incorretos. NÃO FOI POSSÍVEL cadastrar o produto!',
      });
    }
  } catch (error) {
    res.status(400).json({ erro: `${error}` });
  }
});

// READ ALL - Listar todos os produtos
app.get('/produtos', (req, res) => {
  res.json(produtos);
});

// READ - Buscar produto por ID
app.get('/produtos/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const produto = produtos.find((p) => p._id === id);

    if (produto) {
      res.json(produto);
    } else {
      res.json({ message: 'Produto não encontrado!' });
    }
  } catch (error) {
    res.status(400).json({ erro: `${error}` });
  }
});

// UPDATE - Atualizar produto
app.put('/produtos/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nome, qtdeEstoque, preco } = req.body;

    const produto = produtos.find((p) => p._id === id);

    if (produto) {
      produto.nome = nome;
      produto.qtdeEstoque = qtdeEstoque;
      produto.preco = preco;

      res.json({ message: 'Produto alterado com sucesso!' });
    } else {
      res.json({ message: 'Produto não encontrado!' });
    }
  } catch (error) {
    res.status(400).json({ erro: `${error}` });
  }
});

// DELETE - Excluir produto
app.delete('/produtos/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);

    produtos = produtos.filter((p) => p._id !== id);

    res.json({ message: 'Produto excluído com sucesso!' });
  } catch (error) {
    res.status(400).json({ erro: `${error}` });
  }
});

// Inicialização do servidor
app.listen(port, () => {
  console.log(`API "Catálogo de Produtos" rodando na porta ${port}`);
});