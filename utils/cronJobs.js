const cron = require('node-cron');
const Loan = require('../models/Loan');

// Vérifie les emprunts en retard toutes les nuits à 02:00
function startCronJobs() {
  cron.schedule('0 2 * * *', async () => {
    try {
      const now = new Date();
      const overdueLoans = await Loan.find({ status: 'ongoing', dueDate: { $lt: now } });
      for (const loan of overdueLoans) {
        loan.status = 'overdue';
        await loan.save();
      }
      console.log('Cron: vérification des emprunts terminée');
    } catch (err) {
      console.error('Cron error', err);
    }
  });
}

module.exports = { startCronJobs };