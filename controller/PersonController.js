const PersonService = require('../services/PersonService');

// 3. Create and Save
exports.createAndSavePerson = (done) => {
  // Hardcoded data for this specific exercise step
  const personData = { 
    name: "Charlie", 
    age: 25, 
    favoriteFoods: ["Pizza", "Burger"] 
  };
  
  PersonService.createAndSavePerson(personData, done);
};

// 4. Create Many
exports.createManyPeople = (arrayOfPeople, done) => {
  PersonService.createManyPeople(arrayOfPeople, done);
};

// 5. Find by Name
exports.findPeopleByName = (personName, done) => {
  PersonService.findPeopleByName(personName, done);
};

// 6. Find One by Food
exports.findOneByFood = (food, done) => {
  PersonService.findOneByFood(food, done);
};

// 7. Find By ID
exports.findPersonById = (personId, done) => {
  PersonService.findPersonById(personId, done);
};

// 8. Classic Update
exports.findEditThenSave = (personId, done) => {
  PersonService.findEditThenSave(personId, done);
};

// 9. New Update
exports.findAndUpdate = (personName, done) => {
  PersonService.findAndUpdate(personName, done);
};

// 10. Delete One
exports.removeById = (personId, done) => {
  PersonService.removeById(personId, done);
};

// 11. Delete Many
exports.removeManyPeople = (done) => {
  PersonService.removeManyPeople(done);
};

// 12. Chain Query
exports.queryChain = (done) => {
  PersonService.queryChain(done);
};