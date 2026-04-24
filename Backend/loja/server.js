require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const pecasRoutes = require("./src/routes/pecas.routes");

app.use ("/pecas", pecasRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});