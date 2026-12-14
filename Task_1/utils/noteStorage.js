// This file handles reading and writing notes in the JSON file.
const fs = require("fs").promises;
const path = require("path");

const dataFilePath = path.join(__dirname, "..", "data", "notes.json");

// Read notes from disk. If the file is empty, return an empty array.
async function readNotes() {
  const fileContent = await fs.readFile(dataFilePath, "utf8");
  return JSON.parse(fileContent);
}

// Save the complete notes array back to the JSON file.
async function writeNotes(notes) {
  await fs.writeFile(dataFilePath, JSON.stringify(notes, null, 2), "utf8");
}

module.exports = {
  readNotes,
  writeNotes
};