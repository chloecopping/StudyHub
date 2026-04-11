import express from "express";
import path from "path";
import { getDB } from "./db.js";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.get("/rooms", async (req, res) => {
  try {
    const db = await getDB();
    const rooms = await db.collection("studyHub").find().toArray();
    res.json(rooms);
  } catch (err) {
    console.error("Error in /rooms:", err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
