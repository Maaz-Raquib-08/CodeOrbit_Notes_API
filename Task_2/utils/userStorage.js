const fs = require("fs");
const path = require("path");
const dataDirectory = path.join(__dirname, "..", "data");
const usersFile = path.join(dataDirectory, "users.json");

function ensureUsersFile() {
  if (!fs.existsSync(dataDirectory)) fs.mkdirSync(dataDirectory, { recursive: true });
  if (!fs.existsSync(usersFile)) fs.writeFileSync(usersFile, "[]", "utf8");
}

function readUsers() {
  ensureUsersFile();
  return JSON.parse(fs.readFileSync(usersFile, "utf8") || "[]");
}

function writeUsers(users) {
  ensureUsersFile();
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2), "utf8");
}

module.exports = { ensureUsersFile, readUsers, writeUsers };
