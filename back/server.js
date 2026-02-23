const express = require("express");
const { connectToDatabase } = require("./connect");
const cors = require("cors");


const app = express();
const PORT = 3000;

app.use(cors())
app.use(express.json());

let collection;

app.get("/palavras", async (req, res) => {
  try {
    const palavras = await collection.find({}).toArray();
    res.json(palavras);
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar palavras" });
  }
});

app.get("/palavra/random", async (req, res) => {
  try {
    const usedIds = req.query.exclude && req.query.exclude !== "" ? req.query.exclude.split(",") : [];

    // Filtra palavras que ainda não foram usadas
    const filter = usedIds.length > 0 ? { _id: { $nin: usedIds } } : {};
    const palavrasRestantes = await collection.find(filter).toArray();

    if (palavrasRestantes.length === 0) {
      return res.status(404).json({ message: "Sem palavras disponíveis" });
    }

    // Sorteia uma aleatória
    const randomIndex = Math.floor(Math.random() * palavrasRestantes.length);
    const palavraSorteada = palavrasRestantes[randomIndex];

    res.json(palavraSorteada);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar palavra" });
  }
});

async function startServer() {
  try {
    collection = await connectToDatabase();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });

  } catch (error) {
    console.error("Erro ao iniciar servidor:", error);
  }
}

startServer();
