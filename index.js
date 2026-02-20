require('dotenv').config(); 
const express = require('express');
const mongoose = require('mongoose');
const PersonController = require('./controllers/PersonController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is running successfully!');
});


// Example: Route to create a person
app.post('/api/person', PersonController.createAndSavePersonRoute);

// ------------------------------------------------------------------
// DATABASE CONNECTION & SERVER START
// ------------------------------------------------------------------

mongoose.connect(process.env.MONGO_URI, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
})
.then(() => {
  console.log('Successfully connected to MongoDB Atlas');

  app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
  });
})
.catch((err) => {
  console.error('Database connection error:', err.message);
  process.exit(1);
});

// ------------------------------------------------------------------
// EXPORTS FOR TESTING (Required for Checkpoint submission)
// ------------------------------------------------------------------
// We wrap the controller functions to match the 'done' callback style 
// required by the challenge instructions if needed, or export the 
// controller directly if the test framework handles Promises.

module.exports = {
  createAndSavePerson: PersonController.createAndSavePerson,
  createManyPeople: PersonController.createManyPeople,
  findPeopleByName: PersonController.findPeopleByName,
  findOneByFood: PersonController.findOneByFood,
  findPersonById: PersonController.findPersonById,
  findEditThenSave: PersonController.findEditThenSave,
  findAndUpdate: PersonController.findAndUpdate,
  removeById: PersonController.removeById,
  removeManyPeople: PersonController.removeManyPeople,
  queryChain: PersonController.queryChain
};