const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Add images column if not exists (will fail silently if exists)
db.run("ALTER TABLE products ADD COLUMN images TEXT", (err) => {
  if (err && !err.message.includes('duplicate')) {
    console.log('images column note:', err.message);
  } else {
    console.log('images column ready');
  }
});

const BASE = 'http://localhost:3000/images/';
const allImages = JSON.stringify([
  BASE + 'WhatsApp Image 2026-08-03 at 10.08.02 AM.jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.08.02 AM (1).jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.08.02 AM (2).jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.08.03 AM.jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.08.03 AM (1).jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.08.04 AM.jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.08.05 AM.jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.08.49 AM.jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.08.49 AM (1).jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.08.49 AM (2).jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.11.28 AM.jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.11.29 AM.jpeg',
  BASE + 'WhatsApp Image 2026-08-03 at 10.11.29 AM (1).jpeg'
]);

setTimeout(() => {
  db.run("UPDATE products SET images = ? WHERE name = 'Royal Pop OTTO ROSSO'", [allImages], function(err) {
    if (err) console.error('Update error:', err.message);
    else console.log('Updated Royal Pop with', this.changes, 'rows, images count: 13');
    db.close();
  });
}, 300);
