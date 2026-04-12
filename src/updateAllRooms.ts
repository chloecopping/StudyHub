import "dotenv/config";
import { Collection, MongoClient } from "mongodb";
import { room } from "./bookaroom.js";
const client = new MongoClient(process.env.MONGO_URI!);

async function startWorker() {
  await client.connect();
  const db = client.db("studyHub_db");
  const rooms = db.collection("studyHub");

  console.log("⏳ Worker running...");

  setInterval(async () => {
    // Update all booked rooms that haven't reached 120 minutes
    await rooms.updateMany({ isBooked: true }, { $inc: { bookedTime: 1 } });
    await rooms.updateMany(
      { bookedTime: { $gt: 120 } },
      { $set: { isOvertime: true } },
    );
    console.log("Updated booked rooms by +1 minute");
  }, 60_000); // 60 seconds
}

startWorker();
