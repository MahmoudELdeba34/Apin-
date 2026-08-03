const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const priceUpdates = [
  { name: 'Submariner Date', price: 1850 },
  { name: 'Cosmograph Daytona', price: 2150 },
  { name: 'Datejust 36', price: 1650 },
  { name: 'GMT-Master II (Batman)', price: 1950 },
  { name: 'Day-Date 40', price: 2250 },
  { name: 'Explorer', price: 1550 },
  { name: 'Land-Dweller 42', price: 1750 },
  { name: 'Royal Pop OTTO ROSSO', price: 1450 },
  { name: 'MINI FOCUS Stainless Chronograph', price: 1200 }
];

db.serialize(() => {
  const stmt = db.prepare('UPDATE products SET price = ? WHERE name LIKE ?');
  priceUpdates.forEach(item => {
    stmt.run([item.price, `%${item.name}%`], (err) => {
      if (err) console.error(`Failed to update ${item.name}:`, err.message);
      else console.log(`Updated price for ${item.name} -> ${item.price} EGP`);
    });
  });
  stmt.finalize(() => {
    console.log('All watch prices updated to standard Egyptian market rates!');
    db.close();
  });
});
