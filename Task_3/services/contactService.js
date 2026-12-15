const fs = require("fs").promises;
const path = require("path");

const filePath = path.join(__dirname, "../data/contacts.json");

async function readContacts() {
    const content = await fs.readFile(filePath, "utf8");
    return JSON.parse(content);
}

async function saveContacts(contacts) {
    await fs.writeFile(filePath, JSON.stringify(contacts, null, 2), "utf8");
}

async function getAllContacts() {
    return readContacts();
}

async function getContactById(id) {
    const contacts = await readContacts();
    return contacts.find(contact => contact.id === id) || null;
}

async function createContact(contactData) {
    const contacts = await readContacts();
    const newContact = {
        id: Date.now().toString() + Math.random().toString(36).slice(2, 7),
        ...contactData,
        createdAt: new Date().toISOString()
    };
    contacts.push(newContact);
    await saveContacts(contacts);
    return newContact;
}

async function updateContact(id, updateData) {
    const contacts = await readContacts();
    const index = contacts.findIndex(contact => contact.id === id);
    if (index === -1) return null;

    contacts[index] = {
        ...contacts[index],
        ...updateData,
        id: contacts[index].id,
        createdAt: contacts[index].createdAt,
        updatedAt: new Date().toISOString()
    };
    await saveContacts(contacts);
    return contacts[index];
}

async function deleteContact(id) {
    const contacts = await readContacts();
    const index = contacts.findIndex(contact => contact.id === id);
    if (index === -1) return false;

    contacts.splice(index, 1);
    await saveContacts(contacts);
    return true;
}

module.exports = {
    getAllContacts,
    getContactById,
    createContact,
    updateContact,
    deleteContact
};
