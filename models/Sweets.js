const mongoose = require('mongoose');

// Define the structure of a Chocolate document in the database
const chocolateSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    brand: { 
        type: String, 
        required: true 
    },
    type: { 
        type: String, 
        enum: ['Dark', 'Milk', 'White'], // Only allows these three values
        required: true 
    },
    cocoaPercent: { 
        type: Number, 
        min: 0, 
        max: 100 
    },
    price: { 
        type: Number, 
        required: true, 
        min: 0 
    },
    origin: { 
        type: String 
    },
    description: { 
        type: String 
    },
    imageUrl: { 
        type: String 
    }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt dates

// Export the model so we can use it in our controller
module.exports = mongoose.model('Sweets', chocolateSchema);