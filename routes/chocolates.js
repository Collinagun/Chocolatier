var express = require('express');
var router = express.Router();
const chocolateController = require('../controllers/control');

// 1 & 2. GET the list of all chocolates, and POST a new one
router.get('/', chocolateController.getAllChocolates);
router.post('/', chocolateController.createChocolate);

// 3 & 4. GET the form to add a new chocolate
router.get('/new', chocolateController.getNewForm);

// 5, 6, & 7. Show, Edit, Update, and Delete specific chocolates by ID
router.get('/:id', chocolateController.getChocolateById);
router.get('/:id/edit', chocolateController.getEditForm);
router.put('/:id', chocolateController.updateChocolate);
router.delete('/:id', chocolateController.deleteChocolate);

module.exports = router;