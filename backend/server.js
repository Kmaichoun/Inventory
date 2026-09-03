require('dotenv').config();

const bcrypt = require('bcryptjs');
const cors = require('cors');
const express = require('express');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2/promise');

const app = express();
const port = Number(process.env.PORT || 3054);
const defaultImageUrl =
  'https://raw.githubusercontent.com/Kmaichoun/I/main/assets/images/products/asus-rog-strix-b650e-f.png';
const jwtSecret = process.env.JWT_SECRET;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT || 3306),
  waitForConnections: true,
  connectionLimit: 10,
  decimalNumbers: true,
  timezone: '+07:00',
});

app.get('/api', (req, res) => {
  res.send('API is running');
});

function authenticateToken(req, res, next) {
  if (!jwtSecret) {
    return res.status(500).json({ error: 'JWT_SECRET is not configured' });
  }

  const authorization = req.headers.authorization;
  const token = authorization?.startsWith('Bearer ') ? authorization.slice(7) : '';

  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  try {
    req.user = jwt.verify(token, jwtSecret);
    return next();
  } catch {
    return res.status(401).json({ error: 'Session expired or token is invalid' });
  }
}

function requireAdmin(req, res, next) {
  if (String(req.user?.role).toLowerCase() !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }

  return next();
}

app.post('/api/register', async (req, res) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (name.length < 2 || name.length > 150) {
    return res.status(400).json({ error: 'Full name must be 2 to 150 characters' });
  }

  if (username.length < 3 || username.length > 100) {
    return res.status(400).json({ error: 'Username must be 3 to 100 characters' });
  }

  if (!/^[A-Za-z0-9._-]+$/.test(username)) {
    return res.status(400).json({
      error: 'Username can contain only letters, numbers, dots, underscores and hyphens',
    });
  }

  if (email && (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return res.status(400).json({ error: 'Enter a valid email address' });
  }

  if (password.length < 8 || password.length > 128) {
    return res.status(400).json({ error: 'Password must be 8 to 128 characters' });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await pool.query(
      `INSERT INTO users (name, username, password, email, role, status)
       VALUES (?, ?, ?, ?, 'user', 'Active')`,
      [name, username, passwordHash, email || null]
    );

    return res.status(201).json({
      success: true,
      message: 'Account created. Sign in to continue.',
      user: {
        id: String(result.insertId),
        name,
        username,
        email: email || null,
        role: 'user',
      },
    });
  } catch (error) {
    console.error('Registration error:', error.message);

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Username or email already exists' });
    }

    return res.status(500).json({ error: 'Unable to create account' });
  }
});

app.post('/api/login', async (req, res) => {
  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  if (!jwtSecret) {
    return res.status(500).json({ error: 'JWT_SECRET is not configured' });
  }

  try {
    const [rows] = await pool.query(
      `SELECT user_id, name, username, password, email, role, status, lastUpdate
       FROM users
       WHERE username = ? AND status = 'Active'
       LIMIT 1`,
      [username]
    );
    const user = rows[0];

    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const storedHash = String(user.password).startsWith('$2y$')
      ? `$2b$${String(user.password).slice(4)}`
      : String(user.password);
    const passwordMatches = await bcrypt.compare(password, storedHash);

    if (!passwordMatches) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const role = String(user.role || 'user').toLowerCase();
    const token = jwt.sign(
      { sub: String(user.user_id), username: user.username, role },
      jwtSecret,
      { expiresIn: '8h' }
    );

    return res.json({
      token,
      user: {
        id: String(user.user_id),
        name: user.name,
        username: user.username,
        email: user.email ?? null,
        role,
      },
    });
  } catch (error) {
    console.error('Login error:', error.message);
    return res.status(500).json({ error: 'Unable to sign in' });
  }
});

app.get('/api/products', authenticateToken, async (req, res) => {
  const query = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 100) : '';
  const requestedPage = Number.parseInt(String(req.query.page ?? '1'), 10);
  const requestedLimit = Number.parseInt(String(req.query.limit ?? '50'), 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const limit = Number.isFinite(requestedLimit)
    ? Math.min(Math.max(requestedLimit, 1), 50)
    : 50;
  const offset = (page - 1) * limit;
  const searchPattern = `%${query}%`;
  const whereClause = query
    ? 'WHERE name LIKE ? OR category LIKE ? OR sku LIKE ?'
    : '';
  const searchParams = query ? [searchPattern, searchPattern, searchPattern] : [];

  try {
    const [rows] = await pool.query(
      `SELECT * FROM products
       ${whereClause}
       ORDER BY lastUpdate DESC
       LIMIT ? OFFSET ?`,
      [...searchParams, limit, offset]
    );
    const [countRows] = await pool.query(
      `SELECT COUNT(*) AS total FROM products ${whereClause}`,
      searchParams
    );

    return res.json({
      items: rows,
      total: Number(countRows[0]?.total ?? 0),
      page,
      limit,
    });
  } catch (error) {
    console.error('Products error:', error.message);
    return res.status(500).json({ error: 'Failed to fetch products' });
  }
});

function normalizeProduct(body = {}, currentId) {
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const category = typeof body.category === 'string' ? body.category.trim() : '';
  const sku = typeof body.sku === 'string' ? body.sku.trim().toUpperCase() : '';
  const price = Number(body.price);
  const stock = Number(body.stock);
  const locationCount = Number(body.location_count);
  const imageUrl =
    typeof body.image_url === 'string' && body.image_url.trim()
      ? body.image_url.trim()
      : defaultImageUrl;
  const id = currentId || (typeof body.id === 'string' ? body.id.trim() : '') || `p-${Date.now()}`;

  if (!name || !category || !sku) {
    return { error: 'Name, category and SKU are required' };
  }

  if (!Number.isFinite(price) || price <= 0) {
    return { error: 'Price must be greater than zero' };
  }

  if (!Number.isInteger(stock) || stock < 0) {
    return { error: 'Stock must be a whole number of zero or more' };
  }

  if (!Number.isInteger(locationCount) || locationCount < 1) {
    return { error: 'Location count must be at least one' };
  }

  return {
    product: {
      id,
      name,
      category,
      sku,
      price,
      stock,
      stock_text: `${stock} in stock`,
      location_count: locationCount,
      location_text: `${locationCount} ${locationCount === 1 ? 'store' : 'stores'}`,
      badge_status: stock <= 5 ? 'Low in stock' : 'Active',
      image_url: imageUrl,
    },
  };
}

app.post('/api/products', authenticateToken, requireAdmin, async (req, res) => {
  const normalized = normalizeProduct(req.body);

  if (normalized.error) {
    return res.status(400).json({ error: normalized.error });
  }

  const product = normalized.product;

  try {
    await pool.query(
      `INSERT INTO products
        (id, name, category, sku, price, stock, stock_text, location_count,
         location_text, badge_status, image_url, lastUpdate)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        product.id,
        product.name,
        product.category,
        product.sku,
        product.price,
        product.stock,
        product.stock_text,
        product.location_count,
        product.location_text,
        product.badge_status,
        product.image_url,
      ]
    );

    return res.status(201).json({ success: true, productId: product.id, product });
  } catch (error) {
    console.error('Create product error:', error.message);

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Product ID or SKU already exists' });
    }

    return res.status(500).json({ error: 'Failed to create product' });
  }
});

app.put('/api/products/:id', authenticateToken, requireAdmin, async (req, res) => {
  const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';

  if (!id) {
    return res.status(400).json({ error: 'Product ID is required' });
  }

  const normalized = normalizeProduct(req.body, id);

  if (normalized.error) {
    return res.status(400).json({ error: normalized.error });
  }

  const product = normalized.product;

  try {
    const [result] = await pool.query(
      `UPDATE products
       SET name = ?, category = ?, sku = ?, price = ?, stock = ?, stock_text = ?,
           location_count = ?, location_text = ?, badge_status = ?, image_url = ?,
           lastUpdate = NOW()
       WHERE id = ?`,
      [
        product.name,
        product.category,
        product.sku,
        product.price,
        product.stock,
        product.stock_text,
        product.location_count,
        product.location_text,
        product.badge_status,
        product.image_url,
        product.id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    return res.json({ success: true, product });
  } catch (error) {
    console.error('Update product error:', error.message);

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'SKU already exists' });
    }

    return res.status(500).json({ error: 'Failed to update product' });
  }
});

app.delete('/api/products/:id', authenticateToken, requireAdmin, async (req, res) => {
  const id = typeof req.params.id === 'string' ? req.params.id.trim() : '';

  if (!id || id.length > 100) {
    return res.status(400).json({ error: 'Valid product ID is required' });
  }

  try {
    const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    return res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Delete product error:', error.message);
    return res.status(500).json({ error: 'Failed to delete product' });
  }
});

function startServer() {
  return app.listen(port, '0.0.0.0', async () => {
    try {
      await pool.query('SELECT 1');
      console.log(`API running on port ${port}`);
      console.log('Connected to MySQL');
    } catch (error) {
      console.error('MySQL connection failed:', error.message);
    }
  });
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
