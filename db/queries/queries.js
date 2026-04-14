import db from "../client.js";

// GET /files
export async function getAllFiles() {
  const sql = `
    SELECT files.*, folders.name AS folder_name
    FROM files
    JOIN folders ON files.folder_id = folders.id;
  `;
  const { rows } = await db.query(sql);
  return rows;
}

// GET /folders/:id
export async function getFolderWithFiles(id) {
  const sql = `
    SELECT 
      folders.*, 
      json_agg(files.*) AS files
    FROM folders
    LEFT JOIN files ON folders.id = files.folder_id
    WHERE folders.id = $1
    GROUP BY folders.id;
  `;
  const {
    rows: [folder],
  } = await db.query(sql, [id]);
  return folder;
}
