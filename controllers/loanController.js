const Loan = require('../models/Loan');
const Book = require('../models/Book');

exports.createLoan = async (req, res) => {
  try {
    const { bookId, memberId, days } = req.body;
    const book = await Book.findById(bookId);
    if (!book || book.availableCopies < 1) return res.status(400).json({ message: 'Livre non disponible' });

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + (days || 14));

    const loan = await Loan.create({ book: bookId, member: memberId, dueDate });

    book.availableCopies -= 1;
    await book.save();

    res.status(201).json(loan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.returnLoan = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id).populate('book');
    if (!loan) return res.status(404).json({ message: 'Emprunt non trouvé' });
    if (loan.status === 'returned') return res.status(400).json({ message: 'Déjà retourné' });

    loan.returnDate = new Date();
    if (loan.returnDate > loan.dueDate) {
      const daysLate = Math.ceil((loan.returnDate - loan.dueDate) / (1000 * 60 * 60 * 24));
      loan.penalty = daysLate * 1; // 1 unité monétaire par jour
      loan.status = 'overdue';
    } else {
      loan.status = 'returned';
    }
    await loan.save();

    const book = await Book.findById(loan.book._id);
    book.availableCopies += 1;
    await book.save();

    res.json(loan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getLoans = async (req, res) => {
  try {
    const loans = await Loan.find().populate('book member').sort({ loanDate: -1 });
    res.json(loans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};