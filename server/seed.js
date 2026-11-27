'use strict';
const bcrypt = require('bcryptjs');

const DAY = 86400000;
const daysAgo = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };

const USERS = [
  ['Sample Student', 'student@rvu.edu.in', 'Demo@1234', 'Student', 0],
  ['Sample Faculty', 'faculty@rvu.edu.in', 'Demo@1234', 'Faculty', 0],
  ['Sample Staff', 'staff@rvu.edu.in', 'Demo@1234', 'Staff', 0],
  ['Admin', 'admin@rvu.edu.in', 'Admin@1234', 'Staff', 1]
];
// [owner email, type, category, title, location, description, contact, verify question, answer, daysAgo, status]
const ITEMS = [
  ['faculty@rvu.edu.in', 'lost', 'electronics', 'Faculty Laptop Charger', 'School of Engineering', 'Black 65W Dell charger with a white tag reading "Dept CSE" near the plug. Left in a classroom after a lecture.', 'faculty@rvu.edu.in', '', '', 1],
  ['student@rvu.edu.in', 'found', 'electronics', 'Wireless Earbuds', 'Library', 'White earbuds in a charging case, found on a reading table on the second floor.', '9876543210', 'Which brand is printed inside the lid?', 'boat', 1],
  ['student@rvu.edu.in', 'lost', 'id', 'Student ID Card', 'North Café', 'RV University ID card in a transparent holder with a green lanyard. Photo of a student with glasses.', 'student@rvu.edu.in', '', '', 2],
  ['staff@rvu.edu.in', 'found', 'id', 'Staff Lanyard & ID', 'North Café', 'Navy lanyard with a staff ID card, left near the billing counter.', '9845012345', 'Which department is printed on the card?', 'admin', 2],
  ['student@rvu.edu.in', 'lost', 'bags', 'Red Backpack', 'Stadium', 'Red 25L backpack with a football keychain. Contains a notebook, water bottle and a pair of studs.', '9900112233', '', '', 3],
  ['staff@rvu.edu.in', 'found', 'keys', 'Bike Key with Yellow Tag', 'Main Gate & Parking', 'Single two-wheeler key with a yellow rubber tag, found beside the parking gate.', '9741012345', 'What is written on the tag?', 'ka 09', 3],
  ['student@rvu.edu.in', 'lost', 'books', 'Data Structures Textbook', 'Library', 'Thick blue-cover book with sticky notes on many pages and a name written on the first page.', 'student@rvu.edu.in', '', '', 4],
  ['faculty@rvu.edu.in', 'found', 'accessories', 'Silver Wrist Watch', 'Auditorium', 'Analog silver watch with a brown strap found under a seat after the seminar.', 'faculty@rvu.edu.in', 'What is the dial colour?', 'black', 5],
  ['student@rvu.edu.in', 'lost', 'clothing', 'Grey Hoodie', "Boys' Hostel", 'Grey zip-up hoodie, size M, with a small university logo. Left on the common-room sofa.', '9611122334', '', '', 6],
  ['student@rvu.edu.in', 'found', 'other', 'Steel Water Bottle', 'Sports Complex', 'Dark green insulated 1L bottle with a dented base and a sticker of a mountain.', '9632145870', 'Which sticker is on it?', 'mountain', 7],
  ['student@rvu.edu.in', 'lost', 'accessories', 'Black Spectacles Case', 'School of Pure & Applied Sciences', 'Hard black case with prescription spectacles inside. Returned to the owner by a friend.', '9500011122', '', '', 9, 'returned'],
  ['staff@rvu.edu.in', 'found', 'bags', 'Blue Laptop Sleeve', 'Library', 'Padded 14-inch sleeve, handed to the library desk and collected by the owner.', 'staff@rvu.edu.in', 'What is inside the front pocket?', 'pen', 10, 'returned'],
  // Wallets & Purses
  ['student@rvu.edu.in', 'lost', 'wallets', 'Brown Leather Wallet', 'School of Business', 'Bi-fold brown wallet with a library card and a bus pass inside. Dropped between the classrooms and the bus bay.', 'student@rvu.edu.in', '', '', 1],
  ['staff@rvu.edu.in', 'found', 'wallets', 'Brown Bi-fold Wallet', 'Administrative Block', 'Handed in at the front office. Contains a few cards and no cash.', 'staff@rvu.edu.in', 'What colour is the bus pass?', 'blue', 0],
  ['student@rvu.edu.in', 'found', 'wallets', 'Small Coin Purse', "Girls' Hostel", 'Zip coin purse with a keychain attached, found on a table in the hostel mess.', 'student@rvu.edu.in', 'What animal is on the keychain?', 'cat', 2],
  ['faculty@rvu.edu.in', 'lost', 'wallets', 'Slim Card Holder', 'Faculty Housing', 'Grey slim card holder with two cards and some visiting cards. Probably dropped on the walk to the housing block.', 'faculty@rvu.edu.in', '', '', 5],
  ['student@rvu.edu.in', 'lost', 'wallets', 'Green Canvas Wallet', 'Library', 'Velcro wallet with a college bus pass. The owner collected it from the library desk.', 'student@rvu.edu.in', '', '', 11, 'returned'],
  // Stationery
  ['student@rvu.edu.in', 'lost', 'stationery', 'Scientific Calculator', 'School of Engineering', 'Casio fx-991ES with initials scratched on the back cover. Left in the exam hall after the morning paper.', 'student@rvu.edu.in', '', '', 0],
  ['student@rvu.edu.in', 'found', 'stationery', 'Geometry Box', 'School of Pure & Applied Sciences', 'Metal geometry box with a compass and two pencils, found under a lab bench.', 'student@rvu.edu.in', 'What colour is the box?', 'blue', 2],
  ['faculty@rvu.edu.in', 'found', 'stationery', 'Fountain Pen', 'Auditorium', 'Fountain pen with a gold clip, found on the front row after an event.', 'faculty@rvu.edu.in', 'What colour is the pen?', 'maroon', 3],
  ['student@rvu.edu.in', 'lost', 'stationery', 'A4 Spiral Notebook', 'North Café', 'Red A4 spiral notebook with this semester\'s chemistry lab notes. Name written on the inside cover.', 'student@rvu.edu.in', '', '', 3],
  ['staff@rvu.edu.in', 'found', 'stationery', 'Pencil Pouch', 'South Café & Pavilion', 'Transparent zip pouch with highlighters and an eraser, left on a table.', 'staff@rvu.edu.in', 'How many highlighters are inside?', '3', 4],
  // Sports Gear
  ['student@rvu.edu.in', 'lost', 'sports', 'Cricket Bat', 'Stadium', 'English willow bat with a black grip and the owner\'s initials on the back of the blade.', 'student@rvu.edu.in', '', '', 2],
  ['staff@rvu.edu.in', 'found', 'sports', 'Football (Size 5)', 'Sports Complex', 'White and blue football found near the court after evening practice.', 'staff@rvu.edu.in', 'Which brand is printed on the ball?', 'nivia', 1],
  ['student@rvu.edu.in', 'lost', 'sports', 'Badminton Racket', 'Sports Complex', 'Racket in a black zipped cover. Strings were replaced last week.', 'student@rvu.edu.in', '', '', 4],
  ['student@rvu.edu.in', 'found', 'sports', 'Running Shoes', "Boys' Hostel", 'Pair of grey running shoes left near the hostel gym.', 'student@rvu.edu.in', 'What size are the shoes?', '9', 6],
  ['faculty@rvu.edu.in', 'lost', 'sports', 'Yoga Mat', 'Sports Complex', 'Purple yoga mat rolled up with a strap. Collected from the sports office.', 'faculty@rvu.edu.in', '', '', 12, 'returned'],
  // Documents & Files
  ['student@rvu.edu.in', 'lost', 'documents', 'Folder with Marks Cards', 'Administrative Block', 'Clear plastic folder holding 10th and 12th marks cards and photocopies, brought for document verification.', 'student@rvu.edu.in', '', '', 1],
  ['staff@rvu.edu.in', 'found', 'documents', 'Spiral-bound Project Report', 'School of Management', 'Printed project report of about 60 pages, found in a classroom.', 'staff@rvu.edu.in', 'What colour is the cover?', 'green', 2],
  ['student@rvu.edu.in', 'lost', 'documents', 'Exam Hall Ticket', 'School of Allied Health Sciences', 'Printed semester-exam hall ticket in a plastic sleeve. Needed for the next exam.', 'student@rvu.edu.in', '', '', 0],
  ['staff@rvu.edu.in', 'found', 'documents', 'Brown Envelope', 'Post Office', 'Sealed A4 brown envelope with a name written on it, left on the counter.', 'staff@rvu.edu.in', 'Whose name is on the envelope?', 'ananya', 5],
  ['student@rvu.edu.in', 'lost', 'documents', 'Blue File with Offer Letter', 'School of Business', 'Blue file with an internship offer letter and ID photocopies. Returned through the security desk.', 'student@rvu.edu.in', '', '', 13, 'returned'],
  // Lab Gear
  ['student@rvu.edu.in', 'lost', 'lab', 'White Lab Coat', 'School of Pharmacy', 'Full-sleeve lab coat with a name tag stitched on the pocket.', 'student@rvu.edu.in', '', '', 2],
  ['staff@rvu.edu.in', 'found', 'lab', 'Safety Goggles', 'School of Pure & Applied Sciences', 'Clear safety goggles left in the chemistry lab corridor.', 'staff@rvu.edu.in', 'What is written on the strap?', 'lab 2', 3],
  ['student@rvu.edu.in', 'found', 'lab', 'Digital Multimeter', 'School of Engineering', 'Yellow multimeter with both probes, found on a workbench after the practical session.', 'student@rvu.edu.in', 'Which brand is printed on it?', 'mastech', 5],
  ['faculty@rvu.edu.in', 'lost', 'lab', 'Stethoscope', 'School of Allied Health Sciences', 'Black stethoscope in a zipped case, left in a practical room.', 'faculty@rvu.edu.in', '', '', 7],
  // Umbrellas
  ['student@rvu.edu.in', 'lost', 'umbrellas', 'Navy Folding Umbrella', "Girls' Hostel", 'Three-fold navy umbrella in a matching sleeve, left at the hostel entrance during the evening rain.', 'student@rvu.edu.in', '', '', 1],
  ['staff@rvu.edu.in', 'found', 'umbrellas', 'Long Black Umbrella', 'School of Engineering', 'Long umbrella with a curved wooden handle, left in a stand near the first-floor staircase.', 'staff@rvu.edu.in', 'What is tied to the handle?', 'ribbon', 2],
  ['student@rvu.edu.in', 'lost', 'lab', 'Mini Drafter Kit', 'School of Engineering', 'Mini drafter in its box with a pack of set squares. A classmate found it and returned it.', 'student@rvu.edu.in', '', '', 14, 'returned']
];

function seed(db) {
  const insU = db.prepare('INSERT INTO users (name, email, password_hash, role, is_admin, created_at) VALUES (?,?,?,?,?,?)');
  const insI = db.prepare(`INSERT INTO items (user_id, type, category, title, description, location, date, contact, verify_question, verify_answer, photo, status, created_at, returned_at)
    VALUES (?,?,?,?,?,?,?,?,?,?, '', ?, ?, ?)`);
  const ids = {};
  db.transaction(() => {
    USERS.forEach(([n, e, p, r, a]) => { ids[e] = insU.run(n, e, bcrypt.hashSync(p, 10), r, a, Date.now()).lastInsertRowid; });
    // Insert oldest first, so report IDs follow the order in which the reports were made.
    const now = Date.now();
    // Each report is timestamped on its own lost/found day (from 10:00, a few minutes apart) and never in the future.
    ITEMS.map((row, i) => ({ row, created: Math.min(new Date(daysAgo(row[9]) + 'T10:00:00').getTime() + i * 7 * 60000, now - (ITEMS.length - i) * 60000) }))
      .sort((a, b) => a.created - b.created)
      .forEach(({ row: [owner, type, cat, title, loc, desc, contact, vq, va, ago, status], created }) => {
        insI.run(ids[owner], type, cat, title, desc, loc, daysAgo(ago), contact, vq, va, status || 'active', created, status === 'returned' ? Date.now() - (ago - 4) * DAY : null);
      });
  })();
}

function seedIfEmpty(db) {
  if (db.prepare('SELECT COUNT(*) AS n FROM users').get().n > 0) return false;
  seed(db);
  return true;
}

if (require.main === module) {
  const path = require('path');
  const fs = require('fs');
  const { openDb } = require('./db');
  const dataDir = process.env.DATA_DIR || path.join(__dirname, '..', 'data');
  const file = path.join(dataDir, 'lostloop.db');
  if (process.argv.includes('--reset')) for (const s of ['', '-wal', '-shm']) fs.rmSync(file + s, { force: true });
  const db = openDb(file);
  console.log(seedIfEmpty(db) ? 'Database seeded with sample data.' : 'Database already has data (use --reset to wipe it).');
}
module.exports = { seed, seedIfEmpty };
