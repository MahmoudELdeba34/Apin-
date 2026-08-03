const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  // Add brand column if it doesn't exist
  db.run(`ALTER TABLE products ADD COLUMN brand TEXT`, (err) => {
    // Ignore error if column already exists
  });

  // Update Rolex watches with Brand = 'Rolex' and exact model names as collection
  db.run(`UPDATE products SET brand = 'Rolex', collection = 'Daytona' WHERE name LIKE '%Daytona%'`);
  db.run(`UPDATE products SET brand = 'Rolex', collection = 'Submariner' WHERE name LIKE '%Submariner%'`);
  db.run(`UPDATE products SET brand = 'Rolex', collection = 'GMT-Master II' WHERE name LIKE '%GMT-Master%'`);
  db.run(`UPDATE products SET brand = 'Rolex', collection = 'Datejust' WHERE name LIKE '%Datejust%'`);
  db.run(`UPDATE products SET brand = 'Rolex', collection = 'Land-Dweller' WHERE name LIKE '%Land-Dweller%'`);
  db.run(`UPDATE products SET brand = 'Rolex', collection = 'Explorer' WHERE name LIKE '%Explorer%'`);
  db.run(`UPDATE products SET brand = 'Rolex', collection = 'Day-Date' WHERE name LIKE '%Day-Date%'`);

  // Update MINI FOCUS
  db.run(`UPDATE products SET brand = 'MINI FOCUS', collection = 'Chronograph' WHERE name LIKE '%MINI FOCUS%' OR collection = 'MINI FOCUS'`);

  // Update Royal Pop
  db.run(`UPDATE products SET brand = 'Audemars Piguet x Swatch', collection = 'Royal Pop' WHERE name LIKE '%Royal Pop%'`);

  console.log('Brand and Model collections updated successfully in SQLite database!');
});
