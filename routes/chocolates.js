var express = require('express');
var router = express.Router();

// Placeholder route to avoid crashes, similar to index.js
router.get('/', function(req, res, next) {
  res.send('This is the chocolates page. CRUD routes coming soon!');
});

module.exports = router;