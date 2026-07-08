import { MongoClient } from 'mongodb';

const mongodb = new MongoClient('mongodb://localhost:27017/');
await mongodb.connect();
const db = mongodb.db('db14');
const collection = db.collection('student');

const criteria = {
    name:'sahan',
    
};

// const update = {
//     $set: {city:'Kandy'}
// }

const result = await collection.findOne(criteria);
console.log(result);