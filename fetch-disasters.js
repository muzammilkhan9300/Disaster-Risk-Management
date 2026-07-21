require('dotenv').config();
const mongoose = require('mongoose');
const Disaster = require('./models/Disaster');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI);
  const disasters = await Disaster.find();
  console.log(JSON.stringify(disasters, null, 2));
  process.exit(0);
}
test();
