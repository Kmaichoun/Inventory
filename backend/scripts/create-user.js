require('dotenv').config();

const readline = require('node:readline/promises');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

function promptLine(message) {
  const terminal = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return terminal.question(message).finally(() => terminal.close());
}

function promptHidden(message) {
  if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== 'function') {
    throw new Error('Password entry requires an interactive terminal such as PuTTY.');
  }

  return new Promise((resolve, reject) => {
    let value = '';

    function cleanup() {
      process.stdin.off('data', onData);
      process.stdin.setRawMode(false);
      process.stdin.pause();
    }

    function onData(chunk) {
      for (const character of chunk.toString('utf8')) {
        if (character === '\u0003') {
          cleanup();
          process.stdout.write('\n');
          reject(new Error('Cancelled by user.'));
          return;
        }

        if (character === '\r' || character === '\n') {
          cleanup();
          process.stdout.write('\n');
          resolve(value);
          return;
        }

        if (character === '\u0008' || character === '\u007f') {
          if (value.length > 0) {
            value = value.slice(0, -1);
            process.stdout.write('\b \b');
          }
          continue;
        }

        if (character >= ' ') {
          value += character;
          process.stdout.write('*');
        }
      }
    }

    process.stdout.write(message);
    process.stdin.setEncoding('utf8');
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdin.on('data', onData);
  });
}

function validateEnvironment() {
  const requiredVariables = ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];
  const missingVariables = requiredVariables.filter((name) => !process.env[name]);

  if (missingVariables.length > 0) {
    throw new Error(`Missing database settings: ${missingVariables.join(', ')}`);
  }
}

async function createUser() {
  validateEnvironment();

  const name = (await promptLine('Full name: ')).trim();
  const username = (await promptLine('Username: ')).trim();
  const emailInput = (await promptLine('Email (optional): ')).trim();
  const roleInput = (await promptLine('Role [admin/user] (default: user): '))
    .trim()
    .toLowerCase();
  const role = roleInput || 'user';

  if (name.length < 2 || name.length > 150) {
    throw new Error('Full name must contain 2-150 characters.');
  }

  if (username.length < 3 || username.length > 100) {
    throw new Error('Username must contain 3-100 characters.');
  }

  if (!['admin', 'user'].includes(role)) {
    throw new Error('Role must be admin or user.');
  }

  const password = await promptHidden('Password: ');
  const confirmation = await promptHidden('Confirm password: ');

  if (password.length < 8) {
    throw new Error('Password must contain at least 8 characters.');
  }

  if (password !== confirmation) {
    throw new Error('Passwords do not match.');
  }

  const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: 2,
    timezone: '+07:00',
  });

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        user_id INT UNSIGNED NOT NULL AUTO_INCREMENT,
        name VARCHAR(150) NOT NULL,
        username VARCHAR(100) NOT NULL,
        password VARCHAR(255) NOT NULL COMMENT 'bcrypt hash only',
        email VARCHAR(150) DEFAULT NULL,
        role VARCHAR(50) NOT NULL DEFAULT 'user',
        status VARCHAR(50) NOT NULL DEFAULT 'Active',
        lastUpdate DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (user_id),
        UNIQUE KEY uq_users_username (username),
        UNIQUE KEY uq_users_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await pool.query(
      `INSERT INTO users (name, username, password, email, role, status)
       VALUES (?, ?, ?, ?, ?, 'Active')`,
      [name, username, passwordHash, emailInput || null, role]
    );

    console.log(`User created: ${username} (${role}), id ${result.insertId}`);
    console.log('The password was stored as a bcrypt hash.');
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      throw new Error('Username or email already exists.');
    }
    throw error;
  } finally {
    await pool.end();
  }
}

if (require.main === module) {
  createUser().catch((error) => {
    console.error(`Unable to create user: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = { createUser, validateEnvironment };
