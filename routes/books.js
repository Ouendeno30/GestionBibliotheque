const express = require('express');
const router = express.Router();
const booksController = require('../controllers/bookController');  // Assure-toi que le nom et chemin sont exacts

// Routes
router.post('/', booksController.createBook);       // création livre
router.get('/', booksController.getBooks);          // liste livres
router.get('/:id', booksController.getBook);        // détail livre
router.put('/:id', booksController.updateBook);     // mise à jour livre
router.delete('/:id', booksController.deleteBook);  // suppression livre

module.exports = router;
