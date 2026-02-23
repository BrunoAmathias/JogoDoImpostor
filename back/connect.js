const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env")
});
const { MongoClient } = require("mongodb");



const {
  MONGO_USER,
  MONGO_PASS,
  MONGO_CLUSTER,
  MONGO_APP_NAME,
  DB_NAME,
  COLLECTION_NAME
} = process.env;

const uri = `mongodb+srv://${MONGO_USER}:${MONGO_PASS}@${MONGO_CLUSTER}/?appName=${MONGO_APP_NAME}`;

console.log("URI:", uri);

const client = new MongoClient(uri);

async function connectToDatabase() {
    try {
    await client.connect();

    const db = client.db(DB_NAME);
    const collection = db.collection(COLLECTION_NAME);
    console.log(await collection.find({}).toArray());
    
    return collection;

  } catch (error) {
    console.error("❌ Erro:", error);
  }
}

module.exports = { connectToDatabase };

