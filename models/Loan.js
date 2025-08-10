const mongoose = require('mongoose');

const LoanSchema = new mongoose.Schema({
  book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  loanDate: { type: Date, default: Date.now },
  dueDate: { type: Date, required: true },
  returnDate: { type: Date },
  penalty: { type: Number, default: 0 },
  status: { type: String, enum: ['ongoing', 'returned', 'overdue'], default: 'ongoing' }
});

module.exports = mongoose.model('Loan', LoanSchema);