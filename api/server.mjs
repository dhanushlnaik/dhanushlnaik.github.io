import http from 'node:http';
import pg from 'pg';

const { Pool } = pg;

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error('Missing DATABASE_URL environment variable');
  process.exit(1);
}

const cleanConnectionString = DATABASE_URL.replace(/([?&])sslmode=[^&]+&?/, '$1').replace(/[?&]$/, '');

const pool = new Pool({
  connectionString: cleanConnectionString,
  ssl: DATABASE_URL.includes('sslmode=disable') ? false : { rejectUnauthorized: false },
});

const PORT = Number(process.env.PORT || 8787);

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.url === '/api/fingerprints' && req.method === 'GET') {
    try {
      const { rows } = await pool.query(
        'SELECT id, member_no, name, note, ink, seed, pos_x, pos_y, created_at FROM club_fingerprints ORDER BY id DESC LIMIT 120'
      );
      sendJson(res, 200, { entries: rows });
    } catch (err) {
      console.error(err);
      sendJson(res, 500, { error: 'Database query failed' });
    }
    return;
  }

  if (req.url === '/api/fingerprints' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 10_000) req.destroy();
    });
    req.on('end', async () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const name = String(parsed.name || '').trim().slice(0, 26);
        const note = String(parsed.note || '').trim().slice(0, 140);
        const ink = /^#[0-9a-fA-F]{6}$/.test(parsed.ink) ? parsed.ink : '#e83e52';
        const seed = Number.isFinite(Number(parsed.seed))
          ? Math.abs(Math.floor(Number(parsed.seed))) % 2147483647
          : Math.floor(Math.random() * 999999);
        const posX = Math.min(88, Math.max(8, Math.floor(Number(parsed.pos_x) || 50)));
        const posY = Math.min(84, Math.max(10, Math.floor(Number(parsed.pos_y) || 50)));

        if (!name || !note) {
          sendJson(res, 400, { error: 'Name and note are required' });
          return;
        }

        const countRes = await pool.query('SELECT COUNT(*)::int AS total FROM club_fingerprints');
        const nextNum = String((countRes.rows[0]?.total || 0) + 1).padStart(3, '0');

        const insertRes = await pool.query(
          `INSERT INTO club_fingerprints (member_no, name, note, ink, seed, pos_x, pos_y)
           VALUES ($1, $2, $3, $4, $5, $6, $7)
           RETURNING id, member_no, name, note, ink, seed, pos_x, pos_y, created_at`,
          [nextNum, name, note, ink, seed, posX, posY]
        );

        sendJson(res, 201, { entry: insertRes.rows[0] });
      } catch (err) {
        console.error(err);
        sendJson(res, 500, { error: 'Failed to save fingerprint' });
      }
    });
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Club API listening on http://localhost:${PORT}`);
});
