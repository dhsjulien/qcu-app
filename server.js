const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static("public"));

// Endpoint pour renvoyer une question aléatoire
app.get("/question", (req, res) => {
  fs.readFile("questions.json", "utf8", (err, data) => {
    if (err) return res.status(500).send("Erreur lecture questions");
    const questions = JSON.parse(data);
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    res.json(randomQuestion);
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});