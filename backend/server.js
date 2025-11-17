import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import produtosRouter from "./rotas/produtos.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;


app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use(express.static(path.join(__dirname, "../view")));


app.use("/api/produtos", produtosRouter);




app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../view/index.html"));
});



app.use(express.static(path.join(__dirname, "../view")));


app.use("/assets", express.static(path.join(__dirname, "../assets")));


app.use("/uploads", express.static(path.join(__dirname, "./uploads")));

app.listen(PORT, () => {
  console.log(`Servidor rodando em: http://localhost:${PORT}`);
});
