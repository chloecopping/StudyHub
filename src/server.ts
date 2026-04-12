import express from "express";
import path from "path";
import { getDB } from "./db.js";
import { fileURLToPath } from "url";

const __dirname = path.resolve();

const app = express();
const PORT = 3000;

app.use(express.json());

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

app.get("/single/:name", async (req, res) => {
  try {
    let name = req.params.name;
    const db = await getDB();
    const rooms = await db.collection("studyHub").findOne({ roomName: name });
    res.json(rooms);
  } catch (err) {
    console.error("Error in /rooms:", err);
    res.status(500).json({ error: "Server error" });
  }
});
app.post("/release-room", async (req, res) => {
  try {
    const { roomName } = req.body;

    const db = await getDB();
    await db.collection("studyHub").updateOne(
      { roomName },
      {
        $set: {
          isBooked: false,
          bookedTime: 0,
          isOvertime: false,
          isRequested: false,
        },
      },
    );
    res.json({ success: true });
  } catch (err) {
    console.error("Error releasing room:", err);
    res.status(500).json({ error: "Server error" });
  }
});
app.post("/book-room", async (req, res) => {
  try {
    const { roomName } = req.body;

    const db = await getDB();
    await db.collection("studyHub").updateOne(
      { roomName },
      {
        $set: {
          isBooked: true,
          isOvertime: false,
          isRequested: false,
        },
      },
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Error releasing room:", err);
    res.status(500).json({ error: "Server error" });
  }
});
app.post("/request-room", async (req, res) => {
  try {
    const { roomName } = req.body;

    const db = await getDB();
    await db.collection("studyHub").updateOne(
      { roomName },
      {
        $set: {
          isBooked: false,
          isOvertime: false,
          isRequested: true,
        },
      },
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Error releasing room:", err);
    res.status(500).json({ error: "Server error" });
  }
});
app.use(express.static("public"));
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
