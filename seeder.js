const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Service = require('./models/Service');
const User = require('./models/User');

dotenv.config();

const services = [
  {
    name: 'Individual ITR Filing',
    category: 'ITR',
    price: 999,
    description: 'Income Tax Return filing for individuals with salary, house property, and other sources.',
    features: ['Expert CA assistance', 'Maximum tax savings', 'Email support']
  },
  {
    name: 'GST Registration',
    category: 'GST',
    price: 1999,
    description: 'Fast and secure GST registration for your business.',
    features: ['Certificate in 7 days', 'Digital signature included', 'Registration advice']
  },
  {
    name: 'GST Monthly Filing',
    category: 'GST',
    price: 1499,
    description: 'Monthly GSTR-1 and GSTR-3B filing service.',
    features: ['Inward/Outward matching', 'ITC reconciliation', 'Penalty avoidance']
  },
  {
    name: 'Company Registration',
    category: 'Registration',
    price: 5999,
    description: 'Register your Private Limited company easily.',
    features: ['MOA & AOA drafting', 'PAN & TAN included', 'DIN for 2 directors']
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    await Service.deleteMany();
    await Service.insertMany(services);

    console.log('Data Seeded Successfully');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
