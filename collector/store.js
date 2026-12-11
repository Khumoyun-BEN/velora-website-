// SAVING: designs and orders.
//   Designs (answers, profile, brief, four artworks) → data/designs/<id>.json and generated/<id>/
//   Orders → MongoDB collection "collector_orders" when MONGO_URL is set in .env,
//            otherwise data/orders.json (fine for testing and demos)

const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const DATA = path.join(ROOT, "data");
const GENERATED = path.join(ROOT, "generated");
const EDITION_SIZE = Number(process.env.COLLECTOR_EDITION_SIZE || 100);

let mongo = null; // { db } once connected

async function connect() {
  if (!process.env.MONGO_URL) {
    console.log("Collector: buyurtmalar data/orders.json fayliga saqlanadi (MONGO_URL yo'q)");
    return;
  }
  try {
    const { MongoClient } = require("mongodb");
    const client = await MongoClient.connect(process.env.MONGO_URL, { useUnifiedTopology: true, useNewUrlParser: true });
    mongo = { db: client.db() };
    console.log("Collector: MongoDBga ulanish muvaffaqiyatli");
  } catch (error) {
    console.log("Collector: MongoDBga ulanib bo'lmadi, data/orders.json ishlatiladi:", error.message);
  }
}

const newId = () => crypto.randomBytes(6).toString("hex");
const validId = (id) => /^[a-f0-9]{12}$/.test(id);

async function saveDesign({ answers, hero, profile, brief, images, demo }) {
  const id = newId();
  const folder = path.join(GENERATED, id);
  await fs.mkdir(folder, { recursive: true });
  const files = [];
  for (const [index, image] of images.entries()) {
    const ext = image.type === "svg" ? "svg" : "png";
    const name = `${index}.${ext}`;
    await fs.writeFile(path.join(folder, name), image.data);
    files.push(`/generated/${id}/${name}`);
  }
  const design = { id, createdAt: new Date().toISOString(), demo, answers, hero, profile, brief, images: files };
  await fs.mkdir(path.join(DATA, "designs"), { recursive: true });
  await fs.writeFile(path.join(DATA, "designs", `${id}.json`), JSON.stringify(design, null, 2));
  return design;
}

async function getDesign(id) {
  if (!validId(id)) return null;
  try {
    return JSON.parse(await fs.readFile(path.join(DATA, "designs", `${id}.json`), "utf8"));
  } catch {
    return null;
  }
}

async function readFileOrders() {
  try {
    return JSON.parse(await fs.readFile(path.join(DATA, "orders.json"), "utf8"));
  } catch {
    return [];
  }
}

async function countOrders() {
  if (mongo) return mongo.db.collection("collector_orders").countDocuments();
  return (await readFileOrders()).length;
}

async function nextEditionNumber() {
  const taken = await countOrders();
  return taken < EDITION_SIZE ? taken + 1 : null;
}

async function saveOrder(order) {
  const edition = await nextEditionNumber();
  if (!edition) return null;
  const record = { ...order, edition, orderId: newId(), createdAt: new Date().toISOString(), status: "requested" };
  if (mongo) {
    await mongo.db.collection("collector_orders").insertOne({ ...record });
  } else {
    const orders = await readFileOrders();
    orders.push(record);
    await fs.mkdir(DATA, { recursive: true });
    await fs.writeFile(path.join(DATA, "orders.json"), JSON.stringify(orders, null, 2));
  }
  return record;
}

module.exports = { connect, saveDesign, getDesign, saveOrder, nextEditionNumber, EDITION_SIZE, GENERATED };
