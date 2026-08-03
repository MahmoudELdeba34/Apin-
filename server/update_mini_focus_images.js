const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const imagesArray = JSON.stringify([
  'http://localhost:3000/images/mini_focus.jpg',
  'http://localhost:3000/images/mini_focus_blue.jpg',
  'http://localhost:3000/images/mini_focus_green.jpg'
]);

db.serialize(() => {
  db.run(
    `UPDATE products SET images = ?, image = ? WHERE collection = 'MINI FOCUS' OR id = 8 OR seed = 8`,
    [imagesArray, 'http://localhost:3000/images/mini_focus.jpg'],
    function (err) {
      if (err) {
        console.error('Error updating MINI FOCUS images:', err.message);
      } else {
        console.log(`Updated MINI FOCUS images gallery for ${this.changes} row(s).`);
      }
      db.close();
    }
  );
});
