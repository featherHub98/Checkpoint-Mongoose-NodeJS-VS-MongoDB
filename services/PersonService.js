const Person = require('../models/Person');

// 3. Create and Save a Record
exports.createAndSavePerson = (personData, callback) => {
  const person = new Person(personData);
  person.save((err, data) => {
    if (err) return callback(err);
    callback(null, data);
  });
};

// 4. Create Many Records
exports.createManyPeople = (arrayOfPeople, callback) => {
  Person.create(arrayOfPeople, (err, people) => {
    if (err) return callback(err);
    callback(null, people);
  });
};

// 5. Find by Name
exports.findPeopleByName = (personName, callback) => {
  Person.find({ name: personName }, (err, people) => {
    if (err) return callback(err);
    callback(null, people);
  });
};

// 6. Find One by Food
exports.findOneByFood = (food, callback) => {
  Person.findOne({ favoriteFoods: food }, (err, person) => {
    if (err) return callback(err);
    callback(null, person);
  });
};

// 7. Find By ID
exports.findPersonById = (personId, callback) => {
  Person.findById(personId, (err, person) => {
    if (err) return callback(err);
    callback(null, person);
  });
};

// 8. Classic Update (Find, Edit, Save)
exports.findEditThenSave = (personId, callback) => {
  const foodToAdd = "hamburger";
  
  Person.findById(personId, (err, person) => {
    if (err) return callback(err);
    
    // Check if person exists to avoid errors
    if (!person) return callback(new Error("Person not found"));
    
    person.favoriteFoods.push(foodToAdd);
    
    person.save((err, updatedPerson) => {
      if (err) return callback(err);
      callback(null, updatedPerson);
    });
  });
};

// 9. New Update (findOneAndUpdate)
exports.findAndUpdate = (personName, callback) => {
  const ageToSet = 20;
  Person.findOneAndUpdate(
    { name: personName }, 
    { age: ageToSet }, 
    { new: true }, 
    (err, updatedPerson) => {
      if (err) return callback(err);
      callback(null, updatedPerson);
    }
  );
};

// 10. Delete One
exports.removeById = (personId, callback) => {
  Person.findByIdAndRemove(personId, (err, removedPerson) => {
    if (err) return callback(err);
    callback(null, removedPerson);
  });
};

// 11. Delete Many
exports.removeManyPeople = (callback) => {
  Person.remove({ name: "Mary" }, (err, result) => {
    if (err) return callback(err);
    callback(null, result);
  });
};

// 12. Chain Search Query
exports.queryChain = (callback) => {
  Person.find({ favoriteFoods: "burritos" })
    .sort({ name: 1 })
    .limit(2)
    .select({ age: 0 })
    .exec((err, people) => {
      if (err) return callback(err);
      callback(null, people);
    });
};