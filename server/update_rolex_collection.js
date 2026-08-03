const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  // Update existing Rolex watch collections
  db.run(`UPDATE products SET collection = 'Rolex' WHERE name LIKE '%Submariner%' OR name LIKE '%Daytona%' OR name LIKE '%GMT-Master%' OR name LIKE '%Datejust%' OR name LIKE '%Explorer%' OR name LIKE '%Day-Date%'`);
  
  // Update GMT-Master II to include (Batman)
  db.run(`UPDATE products SET name = 'GMT-Master II (Batman)' WHERE name LIKE '%GMT-Master%'`);

  // Insert Land-Dweller if not exists
  db.get(`SELECT * FROM products WHERE name LIKE '%Land-Dweller%'`, (err, row) => {
    if (!row) {
      db.run(`INSERT INTO products (seed, name, collection, price, stock, caseSize, movement, water, strap, description, image, images)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          12,
          'Land-Dweller 42',
          'Rolex',
          520000,
          4,
          '42mm Oystersteel',
          'Perpetual, mechanical, self-winding',
          '100m',
          'Oyster, flat three-piece links',
          'Designed for land exploration and outdoor adventure. Features a 42mm Oystersteel case, bidirectional rotatable bezel, and high-legibility luminous dial.',
          'http://localhost:3000/images/rolex_land_dweller.jpg',
          JSON.stringify(['http://localhost:3000/images/rolex_land_dweller.jpg'])
        ],
        function(err) {
          if (err) console.error(err);
          else console.log('Land-Dweller inserted successfully!');
        }
      );
    } else {
      console.log('Land-Dweller already exists in database.');
    }
  });

  console.log('Rolex collection updated successfully in database.');
});
