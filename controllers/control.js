const Sweets = require('../models/Sweets.js');

// Displays all chocolates (Index)
exports.getAllChocolates = async (req, res) => {
    try {
        const sweets = await Sweets.find();
        // Renders 'chocolates/index' view due to EJS files being in the chocolates folder
        res.render('chocolates/index', { title: 'Sweets', chocolates: sweets }); 
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

// Displays the form 
exports.getNewForm = (req, res) => {
    res.render('chocolates/new', { title: 'Add Sweet' });
};

// Handles form submission to save to DB
exports.createChocolate = async (req, res) => {
    try {
        const newSweet = new Sweets({
            name: req.body.name,
            brand: req.body.brand,
            type: req.body.type,
            cocoaPercent: req.body.cocoaPercent,
            price: req.body.price,
            origin: req.body.origin,
            description: req.body.description,
            imageUrl: req.body.imageUrl
        });
        await newSweet.save(); // Save to MongoDB
        res.redirect('/chocolates'); 
    } catch (error) {
        console.error(error);
        res.status(500).send('Error creating sweet');
    }
};

// READ: Display a single sweet's details (Show)
exports.getChocolateById = async (req, res) => {
    try {
        const sweet = await Sweets.findById(req.params.id);
        if (!sweet) {
            return res.status(404).send('Sweet not found');
        }
        // Passes it to the EJS file as 'chocolate' so all the variables in show.ejs don't need to be renamed
        res.render('chocolates/show', { title: sweet.name, chocolate: sweet }); 
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

// Displays the form to edit a chocolate
exports.getEditForm = async (req, res) => {
    try {
        const sweet = await Sweets.findById(req.params.id);
        if (!sweet) {
            return res.status(404).send('Sweet not found');
        }
        res.render('chocolates/edit', { title: 'Edit Sweet', chocolate: sweet });
    } catch (error) {
        console.error(error);
        res.status(500).send('Server Error');
    }
};

// Handles form submission to update the DB
exports.updateChocolate = async (req, res) => {
    try {
        await Sweets.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.redirect(`/chocolates/${req.params.id}`); 
    } catch (error) {
        console.error(error);
        res.status(500).send('Error updating sweet');
    }
};

// Remove a chocolate from the DB
exports.deleteChocolate = async (req, res) => {
    try {
        await Sweets.findByIdAndDelete(req.params.id);
        res.redirect('/chocolates'); 
    } catch (error) {
        console.error(error);
        res.status(500).send('Error deleting sweet');
    }
};