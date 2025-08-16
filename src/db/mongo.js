import { MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set. Add it to your .env file.");

const client = new MongoClient(uri, { maxPoolSize: 10 });

export async function getDb() {
  if (!client.topology || client.topology.s.state !== "connected") {
    await client.connect();
  }
  const dbName = process.env.DB_NAME || "todo_app";
  return client.db(dbName);
}

export { ObjectId };
