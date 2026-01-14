const express = require("express");
const fs = require("fs");

const app = express();

// 👇 ADD THESE TWO LINES
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.use(express.json());



const FILE = "./confessions.json";

app.get("/admin/confessions", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));
  res.json(data);
});


app.post("/confess", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));

const newConfession = {
  id: Date.now(),
  text: req.body.text,
  time: new Date().toISOString(),
  reactions: {
    heart: 0,
    sad: 0,
    like: 0
  }
};


  data.push(newConfession);
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

  res.send("Confession saved");
});

app.delete("/confess/:id", (req, res) => {
  let data = JSON.parse(fs.readFileSync(FILE));
  const id = Number(req.params.id);

  data = data.filter(c => c.id !== id);
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

  res.send("Deleted");
});


app.post("/react/:id/:type", (req, res) => {
  let data = JSON.parse(fs.readFileSync(FILE));
  const id = Number(req.params.id);
  const type = req.params.type;

  data = data.map(item => {
    if (item.id === id && item.reactions[type] !== undefined) {
      item.reactions[type]++;
    }
    return item;
  });

  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
  res.send("Reaction added");
});



const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log("Server running on port 3000");
});
