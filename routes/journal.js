const express = require('express');
const router = express.Router();
const Journal = require('../models/journal');

// GET /journals - Retrieve all journals
router.get('/journals', async (req, res) => {
    try {
        const journals = await Journal.find();
        res.render('journals/index', { journals });
    } catch (err) {
        res.status(500).send(err);
    }
});

// GET /journal/new - Show form to create a new journal
router.get('/journal/new', (req, res) => {
    res.render('journals/new');
});

// POST /journal - Create a new journal
router.post('/journal', async (req, res) => {
    const { destination, arrivalDate, departureDate, experience, rating } = req.body;
    const journal = new Journal({ destination, arrivalDate, departureDate, experience, rating });
    try {
        await journal.save();
        res.redirect('/journals');
    } catch (err) {
        res.status(400).send(err);
    }
});

// GET /journals/:id - Retrieve a specific journal by ID
router.get('/journals/:id', async (req, res) => {
    try {
        const journal = await Journal.findById(req.params.id);
        res.render('journals/show', { journal });
    } catch (err) {
        res.status(404).send(err);
    }
});

// GET /journals/:id/edit - Show form to edit a journal
router.get('/journals/:id/edit', async (req, res) => {
    try {
        const journal = await Journal.findById(req.params.id);
        res.render('journals/edit', { journal });
    } catch (err) {
        res.status(404).send(err);
    }
});

// PUT /journals/:id - Update a journal
router.put('/journals/:id', async (req, res) => {
    const { experience, rating } = req.body;
    try {
        await Journal.findByIdAndUpdate(req.params.id, { experience, rating });
        res.redirect(`/journals/${req.params.id}`);
    } catch (err) {
        res.status(400).send(err);
    }
});

// DELETE /journals/:id - Delete a journal
router.delete('/journals/:id', async (req, res) => {
    try {
        await Journal.findByIdAndDelete(req.params.id);
        res.redirect('/journals');
    } catch (err) {
        res.status(500).send(err);
    }
});

module.exports = router;