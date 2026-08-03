const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const updates = [
  { name: 'Cosmograph Daytona', image: 'http://localhost:3000/images/rolex_daytona.jpg' },
  { name: 'Datejust 36', image: 'http://localhost:3000/images/rolex_datejust.jpg' },
  { name: 'Submariner Date', image: 'http://localhost:3000/images/rolex_submariner.jpg' },
  { name: 'GMT-Master II (Batman)', image: 'http://localhost:3000/images/rolex_gmt_batman.jpg' },
  { name: 'Land-Dweller 42', image: 'http://localhost:3000/images/rolex_land_dweller.jpg' }
];

db.serialize(() => {
  const stmt = db.prepare(`UPDATE products SET image = ?, images = ? WHERE name LIKE ?`);

  updates.forEach(u => {
    const imagesJson = JSON.stringify([u.image]);
    stmt.run([u.image, imagesJson, `%${u.name}%`], (err) => {
      if (err) console.error(`Failed to update ${u.name}:`, err.message);
      else console.log(`Updated image for ${u.name}`);
    });
  });

  stmt.finalize(() => {
    console.log('All product images successfully updated to local high-resolution assets!');
    db.close();
  });
});
