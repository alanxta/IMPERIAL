
import express from "express";
import multer from "multer";
import path from "path";
import db from "../bd.js";

const router = express.Router();


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });


router.post("/", upload.single("productImage"), async (req, res) => {
  try {
    const {
      codigo,
      codigo_barras,
      nome,
      descricao,
      categoria,
      marca,
      preco_custo,
      preco_venda,
      preco_promocional,
      estoque_atual,
      estoque_minimo,
      unidade,
      fornecedor_id
    } = req.body;

    const imagem = req.file ? req.file.filename : null;

    await db.query(
      `INSERT INTO produtos 
      (codigo, codigo_barras, nome, descricao, categoria, marca,
       preco_custo, preco_venda, preco_promocional,
       estoque_atual, estoque_minimo, unidade, fornecedor_id, imagem)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        codigo,
        codigo_barras,
        nome,
        descricao,
        categoria,
        marca,
        preco_custo,
        preco_venda,
        preco_promocional || null,
        estoque_atual,
        estoque_minimo || 0,
        unidade,
        fornecedor_id || null,
        imagem
      ]
    );

    res.json({ message: "Produto cadastrado com sucesso!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao cadastrar produto." });
  }
});


router.get("/", async (req, res) => {
  const [rows] = await db.query(
    `SELECT p.*, f.nome AS fornecedor
     FROM produtos p
     LEFT JOIN fornecedores f ON f.id = p.fornecedor_id`
  );
  res.json(rows);
});


router.get("/:id", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM produtos WHERE id = ?", [
    req.params.id
  ]);
  if (rows.length === 0) return res.status(404).json({ error: "Produto não encontrado" });
  res.json(rows[0]);
});

export default router;
