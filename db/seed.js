import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  console.log("Emptying the database...");

  // This so i don't get duplicates if I run this twice
  await db.query("DELETE FROM folders");
  await db.query("DELETE FROM files");

  // A list of the folders we want to create
  const folderNames = ["Documents", "Photos", "Projects"];

  // Loop through each folder name
  for (let folderName of folderNames) {
    // Add the folder to the database
    const result = await db.query(
      "INSERT INTO folders (name) VALUES ($1) RETURNING id",
      [folderName],
    );

    // Save the ID of the folder I just made
    const folderId = result.rows[0].id;

    console.log(`Creating files for folder: ${folderName}`);

    // For THIS folder, create 5 files
    for (let i = 1; i <= 5; i++) {
      await db.query(
        "INSERT INTO files (name, size, folder_id) VALUES ($1, $2, $3)",
        [`file_${i}.txt`, 500, folderId],
      );
    }
  }
}
