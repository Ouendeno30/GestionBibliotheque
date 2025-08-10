require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const { startCronJobs } = require('./utils/cronJobs');

const PORT = process.env.PORT || 2000;

connectDB(process.env.MONGODB_URI || 'mongodb://localhost:27017/bibliotheque');

app.listen(PORT, () => {
  console.log(`Server demarrer sur http://localhost:${PORT}`);
  startCronJobs();
});