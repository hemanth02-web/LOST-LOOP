'use strict';
// Single source of truth for allowed values. The frontend (public/js/data.js) mirrors these ids;
// a test checks that the two lists stay identical.
const CATEGORIES = [
  { id: 'id', label: 'ID & Cards' }, { id: 'books', label: 'Books' }, { id: 'bags', label: 'Bags' },
  { id: 'keys', label: 'Keys' }, { id: 'electronics', label: 'Electronics' }, { id: 'clothing', label: 'Clothing' },
  { id: 'accessories', label: 'Accessories' }, { id: 'wallets', label: 'Wallets & Purses' }, { id: 'stationery', label: 'Stationery' },
  { id: 'sports', label: 'Sports Gear' }, { id: 'documents', label: 'Documents & Files' }, { id: 'lab', label: 'Lab Gear' },
  { id: 'umbrellas', label: 'Umbrellas' },
  { id: 'other', label: 'Other' }
];
// Real buildings of the RV University Mysuru campus, as named on the official campus plan.
const LOCATIONS = ['Administrative Block', 'Auditorium', 'Sports Complex', 'Stadium', 'South Café & Pavilion', 'Library', 'North Café', 'School of Engineering', 'School of Pure & Applied Sciences', 'School of Business', 'School of Management', 'School of Allied Health Sciences', 'School of Pharmacy', 'Boys\' Hostel', 'Girls\' Hostel', 'Faculty Housing', 'Guest House', 'Post Office', 'Main Gate & Parking'];
const ROLES = ['Student', 'Faculty', 'Staff'];
module.exports = { CATEGORIES, LOCATIONS, ROLES };
