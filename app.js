import express from "express";
import foldersRouter from "#api/folders";
import * as queries from "./db/queries/queries.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to the Folders API.");
});

app.get("/files", async (req, res) => {
  const files = await queries.getAllFiles();
  res.send(files);
});

app.use("/folders", foldersRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong :(");
});

export default app;
