const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
app.use(cors());
app.use(express.json());

// Serve product images from Angular public folder
const publicDir = path.resolve(__dirname, '../public');
app.use(express.static(publicDir));

const JWT_SECRET = 'super-secret-alpine-key-replace-in-prod';

const fs = require('fs');
let dbPath = path.resolve(__dirname, 'database.sqlite');
if (process.env.VERCEL) {
  dbPath = '/tmp/database.sqlite';
  try {
    const srcPath = path.resolve(__dirname, 'database.sqlite');
    if (!fs.existsSync(dbPath) && fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, dbPath);
    }
  } catch (e) {
    console.error('Error copying sqlite db to /tmp:', e);
  }
}

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database', err.message);
  } else {
    console.log('Connected to the SQLite database.');

    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT, email TEXT UNIQUE, password TEXT, role TEXT
    )`, (err) => {
      if (err) console.error(err);
      db.get('SELECT * FROM users WHERE email = ?', ['admin@alpine.com'], async (err, row) => {
        if (!row) {
          const hashed = await bcrypt.hash('admin123', 10);
          db.run('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            ['Admin', 'admin@alpine.com', hashed, 'admin']);
        }
      });
    });

    db.run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      seed INTEGER, name TEXT, collection TEXT, price REAL,
      stock INTEGER, caseSize TEXT, movement TEXT, water TEXT,
      strap TEXT, description TEXT, image TEXT, images TEXT
    )`, (err) => {
      if (err) console.error(err);

      // Ensure images column exists if table was created previously without it
      db.run(`ALTER TABLE products ADD COLUMN images TEXT`, (err) => {
        // ignore error if column already exists
      });

      const royalPopDesc = 'Audemars Piguet x Swatch Royal Pop OTTO ROSSO. A remarkable fusion of luxury watchmaking and bold pop-art design. Pink bioceramic case 40mm with cherry-red octagonal bezel and eight pink hexagonal screws. Pink tapisserie-textured dial with Super-LumiNova hands and AP x Swatch logo. Sapphire crystal case back revealing the SISTEM51 hand-wind movement with Royal Pop artwork. Pink calfskin strap with red stitching, wearable as necklace, pocket watch, or bag charm.';
      const royalPopImage = '/images/WhatsApp Image 2026-08-03 at 10.08.02 AM.jpeg';
      const royalPopImages = JSON.stringify([
        '/images/WhatsApp Image 2026-08-03 at 10.08.02 AM.jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.08.02 AM (1).jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.08.02 AM (2).jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.08.03 AM.jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.08.03 AM (1).jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.08.04 AM.jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.08.05 AM.jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.08.49 AM.jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.08.49 AM (1).jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.08.49 AM (2).jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.11.28 AM.jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.11.29 AM.jpeg',
        '/images/WhatsApp Image 2026-08-03 at 10.11.29 AM (1).jpeg'
      ]);

      db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
        if (row && row.count === 0) {
          const stmt = db.prepare(`INSERT INTO products
            (seed, name, collection, price, stock, caseSize, movement, water, strap, description, image, images)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);

          const miniFocusImages = JSON.stringify([
            '/images/mini_focus.jpg',
            '/images/mini_focus_blue.jpg',
            '/images/mini_focus_green.jpg'
          ]);

          const seedData = [
            [1, 'Submariner Date', 'Rolex', 1850, 5, '41mm Oystersteel', 'Perpetual, mechanical, self-winding', '300m', 'Oyster, flat three-piece links', "The archetype of the diver's watch. Unidirectional rotatable bezel with Cerachrom insert. A true icon of the deep.", '/images/rolex_submariner.jpg', JSON.stringify(['/images/rolex_submariner.jpg'])],
            [4, 'Cosmograph Daytona', 'Rolex', 2150, 2, '40mm Oystersteel', 'Perpetual, mechanical chronograph', '100m', 'Oyster, flat three-piece links', 'Born to race. Features a tachymetric scale, three counters and pushers. The ultimate tool watch for those with a passion for driving and speed.', '/images/rolex_daytona.jpg', JSON.stringify(['/images/rolex_daytona.jpg'])],
            [7, 'Datejust 36', 'Rolex', 1650, 12, '36mm Oystersteel and white gold', 'Perpetual, mechanical, self-winding', '100m', 'Jubilee, five-piece links', 'The classic watch of reference. Fluted bezel, Cyclops lens over the date, and a timeless design that spans eras.', '/images/rolex_datejust.jpg', JSON.stringify(['/images/rolex_datejust.jpg'])],
            [9, 'GMT-Master II (Batman)', 'Rolex', 1950, 4, '40mm Oystersteel', 'Perpetual, mechanical, self-winding, GMT function', '100m', 'Jubilee, five-piece links', 'Designed to show the time in two different time zones simultaneously. The cosmopolitan watch par excellence.', '/images/rolex_gmt_batman.jpg', JSON.stringify(['/images/rolex_gmt_batman.jpg'])],
            [2, 'Day-Date 40', 'Rolex', 2250, 1, '40mm 18 ct yellow gold', 'Perpetual, mechanical, self-winding', '100m', 'President, semi-circular three-piece links', 'The ultimate prestige watch. The first watch to indicate the day of the week spelt out in full. Crafted entirely in precious metal.', 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=800', null],
            [11, 'Explorer', 'Rolex', 1550, 8, '36mm Oystersteel', 'Perpetual, mechanical, self-winding', '100m', 'Oyster, flat three-piece links', 'Inspired by the first successful ascent of Mount Everest. Highly legible black dial with large luminescent hour markers.', 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&q=80&w=800', null],
            [12, 'Land-Dweller 42', 'Rolex', 1750, 4, '42mm Oystersteel', 'Perpetual, mechanical, self-winding', '100m', 'Oyster, flat three-piece links', 'Designed for land exploration and outdoor adventure. Features a 42mm Oystersteel case, bidirectional rotatable bezel, and high-legibility luminous dial.', '/images/rolex_land_dweller.jpg', JSON.stringify(['/images/rolex_land_dweller.jpg'])],
            [3, 'Royal Pop OTTO ROSSO', 'Limited Edition', 1450, 3, '40mm Bioceramic (Pink + Cherry Red)', 'SISTEM51 Mechanical Hand-Wind', '30m', 'Pink Calfskin Leather with Red Stitching', royalPopDesc, royalPopImage, royalPopImages],
            [8, 'MINI FOCUS Stainless Chronograph', 'MINI FOCUS', 1200, 25, '42mm Stainless Steel', 'Quartz Chronograph', '3 ATM Water Resistant', 'Stainless Steel Bracelet', 'MINI FOCUS Original — Official distributor. Stainless steel case & bracelet, quartz chronograph movement, water resistant. Comes with serial number, box, catalog & 12-month warranty.', '/images/mini_focus.jpg', miniFocusImages]
          ];

          seedData.forEach(p => stmt.run(p));
          stmt.finalize();
          console.log('Database seeded with products including Royal Pop and MINI FOCUS.');
        } else {
          // Always update images to relative paths in existing DB
          db.run(`UPDATE products SET image = REPLACE(image, 'http://localhost:3000/images/', '/images/') WHERE image LIKE '%localhost%'`);
          db.run(`UPDATE products SET images = REPLACE(images, 'http://localhost:3000/images/', '/images/') WHERE images LIKE '%localhost%'`);
          // Update prices to market rates
          db.run(`UPDATE products SET price = 1850 WHERE name = 'Submariner Date'`);
          db.run(`UPDATE products SET price = 2150 WHERE name = 'Cosmograph Daytona'`);
          db.run(`UPDATE products SET price = 1650 WHERE name = 'Datejust 36'`);
          db.run(`UPDATE products SET price = 1950 WHERE name LIKE '%GMT-Master%'`);
          db.run(`UPDATE products SET price = 2250 WHERE name = 'Day-Date 40'`);
          db.run(`UPDATE products SET price = 1550 WHERE name = 'Explorer'`);
          db.run(`UPDATE products SET price = 1750 WHERE name = 'Land-Dweller 42'`);
          db.run(`UPDATE products SET price = 1450 WHERE name LIKE '%Royal Pop%'`);
          db.run(`UPDATE products SET images = ? WHERE name LIKE '%Royal Pop%'`, [royalPopImages]);
          db.run(`UPDATE products SET image = ? WHERE name LIKE '%Royal Pop%'`, [royalPopImage]);
          db.run(`UPDATE products SET images = ? WHERE collection = 'MINI FOCUS'`, [JSON.stringify([
            '/images/mini_focus.jpg',
            '/images/mini_focus_blue.jpg',
            '/images/mini_focus_green.jpg'
          ])], (err) => {
            if (err) console.error('Failed to update MINI FOCUS images:', err.message);
            else console.log('All product images updated to relative paths. Prices updated to market rates.');
          });
        }
      });
    });

    db.run(`CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY, date TEXT, customer TEXT,
      items TEXT, total REAL, status TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS promocodes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE,
      discount REAL
    )`, (err) => {
      if (err) console.error(err);
      db.get('SELECT COUNT(*) as count FROM promocodes', (err, row) => {
        if (row && row.count === 0) {
          db.run('INSERT INTO promocodes (code, discount) VALUES (?, ?)', ['ALPINE20', 20]);
          db.run('INSERT INTO promocodes (code, discount) VALUES (?, ?)', ['ALPINE10', 10]);
          db.run('INSERT INTO promocodes (code, discount) VALUES (?, ?)', ['VIP50', 50]);
          console.log('Promocodes seeded');
        }
      });
    });

    db.run(`CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId TEXT,
      name TEXT,
      rating INTEGER,
      comment TEXT,
      date TEXT
    )`, (err) => {
      if (err) console.error(err);
      db.get('SELECT COUNT(*) as count FROM reviews', (err, row) => {
        if (row && row.count === 0) {
          db.run(`INSERT INTO reviews (productId, name, rating, comment, date) VALUES (?, ?, ?, ?, ?)`,
            ['3', 'Alexander Wright', 5, 'Exceptional pop-art craftsmanship. The Sistem51 movement runs flawlessly.', '2026-08-01']);
          db.run(`INSERT INTO reviews (productId, name, rating, comment, date) VALUES (?, ?, ?, ?, ?)`,
            ['3', 'Elena Rostova', 5, 'Stunning design and rapid insured shipping. Worth every EGP!', '2026-08-02']);
          console.log('Reviews seeded');
        }
      });
    });

    db.run(`CREATE TABLE IF NOT EXISTS cart (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      productId TEXT NOT NULL,
      qty INTEGER NOT NULL DEFAULT 1,
      UNIQUE(userId, productId)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS wishlist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      productId TEXT NOT NULL,
      UNIQUE(userId, productId)
    )`);
  }
});

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (token == null) return res.sendStatus(401);
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

const requireAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') next();
  else res.sendStatus(403);
};

app.post('/api/auth/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || name.trim().length < 3) return res.status(400).json({ error: 'Please enter a valid full name (at least 3 characters)' });
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) return res.status(400).json({ error: 'Please enter a valid email address' });
    if (!password || password.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters long' });

    const hashed = await bcrypt.hash(password, 10);
    db.run('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name.trim(), email.trim(), hashed, 'customer'], function(err) {
        if (err) {
          if (err.message.includes('UNIQUE')) return res.status(400).json({ error: 'Email already exists' });
          return res.status(500).json({ error: err.message });
        }
        const token = jwt.sign({ id: this.lastID, name, email, role: 'customer' }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ token });
      });
  } catch (err) {
    next(err);
  }
});

app.post('/api/auth/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
      try {
        if (err) return res.status(500).json({ error: err.message });
        if (!user) return res.status(401).json({ error: 'Invalid credentials' });
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
        const token = jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ token });
      } catch (innerErr) {
        next(innerErr);
      }
    });
  } catch (err) {
    next(err);
  }
});

app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const parsed = rows.map(r => ({
      ...r,
      images: r.images ? JSON.parse(r.images) : null
    }));
    res.json(parsed);
  });
});

app.get('/api/products/:id', (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Product not found' });
    row.images = row.images ? JSON.parse(row.images) : null;
    res.json(row);
  });
});

app.post('/api/products', authenticateToken, requireAdmin, (req, res) => {
  const { name, collection, price, stock, caseSize, movement, water, strap, description, image } = req.body;
  const seed = Math.floor(Math.random() * 12) + 1;
  db.run(`INSERT INTO products (seed, name, collection, price, stock, caseSize, movement, water, strap, description, image)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [seed, name, collection, price, stock, caseSize, movement, water, strap, description, image],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, ...req.body, seed });
    });
});

app.put('/api/products/:id', authenticateToken, requireAdmin, (req, res) => {
  const { name, collection, price, stock, caseSize, movement, water, strap, description, image } = req.body;
  db.run(`UPDATE products SET name=?, collection=?, price=?, stock=?, caseSize=?, movement=?, water=?, strap=?, description=?, image=? WHERE id=?`,
    [name, collection, price, stock, caseSize, movement, water, strap, description, image, req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, changes: this.changes });
    });
});

app.delete('/api/products/:id', authenticateToken, requireAdmin, (req, res) => {
  db.run('DELETE FROM products WHERE id = ?', req.params.id, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, changes: this.changes });
  });
});

app.get('/api/orders', authenticateToken, (req, res) => {
  let query = 'SELECT * FROM orders ORDER BY date DESC';
  let params = [];
  if (req.user.role === 'customer') {
    query = 'SELECT * FROM orders WHERE customer LIKE ? ORDER BY date DESC';
    params = [`%${req.user.email}%`];
  }
  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const formattedRows = rows.map(r => ({
      ...r,
      customer: JSON.parse(r.customer),
      items: JSON.parse(r.items)
    }));
    res.json(formattedRows);
  });
});

app.post('/api/orders', (req, res) => {
  const { id, date, customer, items, total, status } = req.body;
  
  if (!customer || !customer.name || customer.name.trim().length < 3) {
    return res.status(400).json({ error: 'Valid customer name is required' });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!customer.email || !emailRegex.test(customer.email.trim())) {
    return res.status(400).json({ error: 'Valid customer email is required' });
  }
  const phoneRegex = /^(?:\+20|0)?1[0125]\d{8}$/;
  if (!customer.phone || !phoneRegex.test(customer.phone.trim().replace(/\s+/g, ''))) {
    return res.status(400).json({ error: 'Valid Egyptian phone number is required' });
  }
  if (!customer.address || customer.address.trim().length < 8) {
    return res.status(400).json({ error: 'Detailed street address is required' });
  }
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain at least one item' });
  }

  db.serialize(() => {
    db.run(`INSERT INTO orders (id, date, customer, items, total, status) VALUES (?, ?, ?, ?, ?, ?)`,
      [id, date, JSON.stringify(customer), JSON.stringify(items), total, status],
      (err) => {
        if (err) return res.status(500).json({ error: err.message });
        const stmt = db.prepare('UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?');
        items.forEach(item => stmt.run(item.qty, item.id));
        stmt.finalize();
        res.json({ success: true, id });
      });
  });
});

app.put('/api/orders/:id/status', authenticateToken, requireAdmin, (req, res) => {
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: 'Status required' });
  db.run('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, status });
  });
});

/* ============================================================
   CART ENDPOINTS
   ============================================================ */

app.get('/api/cart', authenticateToken, (req, res) => {
  db.all('SELECT * FROM cart WHERE userId = ?', [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

app.post('/api/cart', authenticateToken, (req, res) => {
  const { productId, qty } = req.body;
  if (!productId || !qty) return res.status(400).json({ error: 'productId and qty required' });
  db.run(
    `INSERT INTO cart (userId, productId, qty) VALUES (?, ?, ?)
     ON CONFLICT(userId, productId) DO UPDATE SET qty = excluded.qty`,
    [req.user.id, String(productId), Number(qty)],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, userId: req.user.id, productId, qty });
    }
  );
});

app.delete('/api/cart/:productId', authenticateToken, (req, res) => {
  db.run('DELETE FROM cart WHERE userId = ? AND productId = ?',
    [req.user.id, req.params.productId],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, changes: this.changes });
    }
  );
});

app.delete('/api/cart', authenticateToken, (req, res) => {
  db.run('DELETE FROM cart WHERE userId = ?', [req.user.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true, changes: this.changes });
  });
});

/* ============================================================
   WISHLIST ENDPOINTS
   ============================================================ */

app.get('/api/wishlist', authenticateToken, (req, res) => {
  db.all('SELECT productId FROM wishlist WHERE userId = ?', [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json((rows || []).map(r => r.productId));
  });
});

app.post('/api/wishlist', authenticateToken, (req, res) => {
  const { productId } = req.body;
  if (!productId) return res.status(400).json({ error: 'productId required' });
  db.run(
    'INSERT OR IGNORE INTO wishlist (userId, productId) VALUES (?, ?)',
    [req.user.id, String(productId)],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, productId });
    }
  );
});

app.delete('/api/wishlist/:productId', authenticateToken, (req, res) => {
  db.run('DELETE FROM wishlist WHERE userId = ? AND productId = ?',
    [req.user.id, req.params.productId],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, changes: this.changes });
    }
  );
});

/* ============================================================
   ORDER TRACKING (public)
   ============================================================ */

app.get('/api/orders/track/:id', (req, res) => {
  const cleanId = req.params.id.trim().toUpperCase();
  db.get('SELECT * FROM orders WHERE UPPER(id) = ?', [cleanId], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Order not found' });
    row.customer = JSON.parse(row.customer);
    row.items = JSON.parse(row.items);
    res.json(row);
  });
});

app.get('/api/reviews/:productId', (req, res) => {
  db.all('SELECT * FROM reviews WHERE productId = ? ORDER BY id DESC', [req.params.productId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

app.post('/api/reviews', (req, res) => {
  const { productId, name, rating, comment } = req.body;
  if (!productId || !name || !rating || !comment) return res.status(400).json({ error: 'All fields required' });
  const date = new Date().toISOString().split('T')[0];
  db.run('INSERT INTO reviews (productId, name, rating, comment, date) VALUES (?, ?, ?, ?, ?)',
    [String(productId), name, Number(rating), comment, date],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, productId, name, rating, comment, date });
    });
});

app.get('/api/promocodes', (req, res) => {
  db.all('SELECT * FROM promocodes ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows || []);
  });
});

app.post('/api/promocodes', authenticateToken, requireAdmin, (req, res) => {
  const { code, discount } = req.body;
  if (!code || !discount) return res.status(400).json({ error: 'Code and discount required' });
  const formattedCode = code.trim().toUpperCase().replace(/\s+/g, '');
  db.run('INSERT INTO promocodes (code, discount) VALUES (?, ?)',
    [formattedCode, discount],
    function(err) {
      if (err) {
        if (err.message.includes('UNIQUE')) return res.status(400).json({ error: 'Promo code already exists' });
        return res.status(500).json({ error: err.message });
      }
      res.json({ id: this.lastID, code: formattedCode, discount });
    });
});

app.delete('/api/promocodes/:id', authenticateToken, requireAdmin, (req, res) => {
  db.run('DELETE FROM promocodes WHERE id = ?', req.params.id, function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;