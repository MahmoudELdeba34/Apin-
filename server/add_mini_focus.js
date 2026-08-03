const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

const newProduct = {
  seed: 8,
  name: 'MINI FOCUS Stainless Chronograph',
  collection: 'MINI FOCUS',
  price: 1200,
  stock: 25,
  caseSize: '42mm',
  movement: 'Quartz Chronograph',
  water: '3 ATM Water Resistant',
  strap: 'Stainless Steel Bracelet',
  description: 'ساعة MINI FOCUS Original 💯 الأصلية من الموزع المعتمد. هيكل وسير ستانلس ستيل فاخر مقاوم للماء والصدأ مع ماكينة كوارتز كرونوغراف دقيقة. تأتي بالسيريال نمبر، الشنطة، البوكس، والكتالوج الأصلي مع ضمان لمدة 12 شهر ضد عيوب الصناعة.',
  image: 'http://localhost:3000/images/mini_focus.jpg',
  images: JSON.stringify(['http://localhost:3000/images/mini_focus.jpg'])
};

db.serialize(() => {
  db.run(`INSERT INTO products (seed, name, collection, price, stock, caseSize, movement, water, strap, description, image, images)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      newProduct.seed,
      newProduct.name,
      newProduct.collection,
      newProduct.price,
      newProduct.stock,
      newProduct.caseSize,
      newProduct.movement,
      newProduct.water,
      newProduct.strap,
      newProduct.description,
      newProduct.image,
      newProduct.images
    ],
    function (err) {
      if (err) {
        console.error('Error inserting product:', err.message);
      } else {
        console.log(`Product added successfully with ID: ${this.lastID}`);
      }
      db.close();
    }
  );
});
