const mongoose = require('mongoose');

const journalSchema = new mongoose.Schema({
    destination: {
        type: String,
        required: true,
        immutable: true
    },
    arrivalDate: {
        type: Date,
        required: true,
        validate: {
            validator: function(value) {
                return value >= new Date(); // Arrival date must be today or in the future
            },
            message: 'Arrival date must be today or in the future.'
        }
    },
    departureDate: {
        type: Date,
        required: true,
        validate: {
            validator: function(value) {
                return value > this.arrivalDate; // Departure date must be after arrival date
            },
            message: 'Departure date must be after arrival date.'
        }
    },
    experience: {
        type: String,
        required: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    }
});

module.exports = mongoose.model('Journal', journalSchema);