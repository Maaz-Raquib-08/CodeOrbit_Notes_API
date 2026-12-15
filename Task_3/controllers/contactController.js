const contactService = require("../services/contactService");

const ALLOWED_FIELDS = ["name", "email", "phone", "address"];

function validateContact(data, isUpdate = false) {
    const errors = [];

    if (!isUpdate || data.name !== undefined) {
        if (typeof data.name !== "string" || data.name.trim().length < 2) {
            errors.push("Name must contain at least 2 characters.");
        }
    }

    if (!isUpdate || data.email !== undefined) {
        if (typeof data.email !== "string" ||
            !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(data.email.trim())) {
            errors.push("Please provide a valid email address.");
        }
    }

    if (!isUpdate || data.phone !== undefined) {
        if (typeof data.phone !== "string" ||
            !/^\\+?[0-9]{10,15}$/.test(data.phone.trim())) {
            errors.push("Phone must contain 10 to 15 digits; an optional leading + is allowed.");
        }
    }

    if (data.address !== undefined &&
        (typeof data.address !== "string" || data.address.trim().length < 3)) {
        errors.push("Address must contain at least 3 characters.");
    }

    return errors;
}

function rejectUnknownFields(data) {
    return Object.keys(data).filter(field => !ALLOWED_FIELDS.includes(field));
}

async function createContact(req, res, next) {
    try {
        const invalidFields = rejectUnknownFields(req.body);
        if (invalidFields.length) {
            return res.status(400).json({
                success: false,
                message: "Invalid fields provided.",
                fields: invalidFields
            });
        }

        const errors = validateContact(req.body);
        if (errors.length) return res.status(400).json({ success: false, errors });

        const contact = await contactService.createContact({
            name: req.body.name.trim(),
            email: req.body.email.trim().toLowerCase(),
            phone: req.body.phone.trim(),
            ...(req.body.address !== undefined ? { address: req.body.address.trim() } : {})
        });

        return res.status(201).json({
            success: true,
            message: "Contact created successfully.",
            data: contact
        });
    } catch (error) {
        next(error);
    }
}

async function getAllContacts(req, res, next) {
    try {
        const contacts = await contactService.getAllContacts();
        return res.status(200).json({
            success: true,
            count: contacts.length,
            data: contacts
        });
    } catch (error) {
        next(error);
    }
}

async function getContactById(req, res, next) {
    try {
        const contact = await contactService.getContactById(req.params.id);
        if (!contact) {
            return res.status(404).json({ success: false, message: "Contact not found." });
        }
        return res.status(200).json({ success: true, data: contact });
    } catch (error) {
        next(error);
    }
}

async function updateContact(req, res, next) {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one field is required."
            });
        }

        const invalidFields = rejectUnknownFields(req.body);
        if (invalidFields.length) {
            return res.status(400).json({
                success: false,
                message: "Invalid fields provided.",
                fields: invalidFields
            });
        }

        const errors = validateContact(req.body, true);
        if (errors.length) return res.status(400).json({ success: false, errors });

        const updateData = {};
        for (const field of ALLOWED_FIELDS) {
            if (req.body[field] !== undefined) {
                const value = req.body[field].trim();
                updateData[field] = field === "email" ? value.toLowerCase() : value;
            }
        }

        const contact = await contactService.updateContact(req.params.id, updateData);
        if (!contact) {
            return res.status(404).json({ success: false, message: "Contact not found." });
        }

        return res.status(200).json({
            success: true,
            message: "Contact updated successfully.",
            data: contact
        });
    } catch (error) {
        next(error);
    }
}

async function deleteContact(req, res, next) {
    try {
        const deleted = await contactService.deleteContact(req.params.id);
        if (!deleted) {
            return res.status(404).json({ success: false, message: "Contact not found." });
        }
        return res.status(200).json({
            success: true,
            message: "Contact deleted successfully."
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    createContact,
    getAllContacts,
    getContactById,
    updateContact,
    deleteContact
};
