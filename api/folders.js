import express from "express";
import * as queries from "../db/queries/queries.js";
import db from "../db/client.js";

const router = express.Router();

// 1. GET /files
router.get("/files", async (req, res) => {
  const files = await queries.getAllFiles();
  res.send(files);
});

// 2. GET /folders
router.get("/", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM folders");
  res.send(rows);
});

// 3. GET /folders/:id
router.get("/:id", async (req, res) => {
  const folder = await queries.getFolderWithFiles(req.params.id);
  if (!folder) return res.status(404).send("Folder not found");

  if (folder.files && folder.files[0] === null) {
    folder.files = [];
  }

  res.send(folder);
});

// 4. POST /folders/:id/files
router.post("/:id/files", async (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0)
    return res.status(400).send("Body required");

  const { name, size } = req.body;
  const folderId = req.params.id;

  if (!name || !size) return res.status(400).send("Missing fields");

  try {
    const {
      rows: [file],
    } = await db.query(
      "INSERT INTO files (name, size, folder_id) VALUES ($1, $2, $3) RETURNING *",
      [name, size, folderId],
    );
    res.status(201).send(file);
  } catch (err) {
    res.status(404).send("Folder not found");
  }
});

export default router;
