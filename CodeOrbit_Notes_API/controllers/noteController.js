// Controller functions contain the main logic for each Notes API endpoint.
const {
  readNotes,
  writeNotes
} = require("../utils/noteStorage");

// GET /api/notes - return all notes.
async function getAllNotes(req, res, next) {
  try {
    const notes = await readNotes();

    res.status(200).json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/notes/:id - return one note by its ID.
async function getNoteById(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Note ID must be a positive integer."
      });
    }

    const notes = await readNotes();
    const note = notes.find((item) => item.id === id);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found."
      });
    }

    res.status(200).json({
      success: true,
      data: note
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/notes - validate and create a new note.
async function createNote(req, res, next) {
  try {
    const { title, description } = req.body;

    // Both fields are required and must be non-empty strings.
    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Both title and description are required as non-empty strings."
      });
    }

    const notes = await readNotes();

    // Generate the next ID. IDs remain numeric and easy to use in URLs.
    const nextId = notes.length
      ? Math.max(...notes.map((note) => note.id)) + 1
      : 1;

    const newNote = {
      id: nextId,
      title: title.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
      updatedAt: null
    };

    notes.push(newNote);
    await writeNotes(notes);

    res.status(201).json({
      success: true,
      message: "Note created successfully.",
      data: newNote
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/notes/:id - update an existing note.
async function updateNote(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Note ID must be a positive integer."
      });
    }

    const { title, description } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Both title and description are required as non-empty strings."
      });
    }

    const notes = await readNotes();
    const noteIndex = notes.findIndex((item) => item.id === id);

    if (noteIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Note not found."
      });
    }

    notes[noteIndex] = {
      ...notes[noteIndex],
      title: title.trim(),
      description: description.trim(),
      updatedAt: new Date().toISOString()
    };

    await writeNotes(notes);

    res.status(200).json({
      success: true,
      message: "Note updated successfully.",
      data: notes[noteIndex]
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/notes/:id - delete an existing note.
async function deleteNote(req, res, next) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Note ID must be a positive integer."
      });
    }

    const notes = await readNotes();
    const noteIndex = notes.findIndex((item) => item.id === id);

    if (noteIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Note not found."
      });
    }

    const deletedNote = notes.splice(noteIndex, 1)[0];
    await writeNotes(notes);

    res.status(200).json({
      success: true,
      message: "Note deleted successfully.",
      data: deletedNote
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
};