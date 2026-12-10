import { Client } from 'pg';

interface Env {
  ASSETS: Fetcher;
  DATABASE_URL: string;
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

async function withDb<T>(databaseUrl: string, fn: (client: Client) => Promise<T>): Promise<T> {
  const cleanUrl = databaseUrl.replace(/([?&])sslmode=[^&]+&?/, '$1').replace(/[?&]$/, '');
  const useSsl = databaseUrl.includes('sslmode=require');
  const client = new Client({
    connectionString: cleanUrl,
    ssl: useSsl ? { rejectUnauthorized: false } : false,
  });
  await client.connect();
  try {
    return await fn(client);
  } finally {
    await client.end();
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/fingerprints') {
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
          },
        });
      }

      if (!env.DATABASE_URL) {
        return jsonResponse({ error: 'DATABASE_URL secret is not configured' }, 500);
      }

      if (request.method === 'GET') {
        try {
          const entries = await withDb(env.DATABASE_URL, async (client) => {
            const { rows } = await client.query(
              'SELECT id, member_no, name, note, ink, seed, pos_x, pos_y, created_at FROM club_fingerprints ORDER BY id DESC LIMIT 120'
            );
            return rows;
          });
          return jsonResponse({ entries }, 200);
        } catch (err) {
          console.error('GET /api/fingerprints error:', err);
          return jsonResponse({ error: 'Database query failed' }, 500);
        }
      }

      if (request.method === 'POST') {
        try {
          const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
          const name = String(body.name || '').trim().slice(0, 26);
          const note = String(body.note || '').trim().slice(0, 140);
          const ink =
            typeof body.ink === 'string' && /^#[0-9a-fA-F]{6}$/.test(body.ink)
              ? body.ink
              : '#c81d32';
          const seed = Number.isFinite(Number(body.seed))
            ? Math.abs(Math.floor(Number(body.seed))) % 2147483647
            : Math.floor(Math.random() * 999999);
          const posX = Math.min(92, Math.max(8, Math.floor(Number(body.pos_x) || 50)));
          const posY = Math.min(88, Math.max(12, Math.floor(Number(body.pos_y) || 50)));

          if (!name || !note) {
            return jsonResponse({ error: 'Name and note are required' }, 400);
          }

          const entry = await withDb(env.DATABASE_URL, async (client) => {
            const countRes = await client.query('SELECT COUNT(*)::int AS total FROM club_fingerprints');
            const nextNum = String((countRes.rows[0]?.total || 0) + 1).padStart(3, '0');
            const insertRes = await client.query(
              `INSERT INTO club_fingerprints (member_no, name, note, ink, seed, pos_x, pos_y)
               VALUES ($1, $2, $3, $4, $5, $6, $7)
               RETURNING id, member_no, name, note, ink, seed, pos_x, pos_y, created_at`,
              [nextNum, name, note, ink, seed, posX, posY]
            );
            return insertRes.rows[0];
          });

          return jsonResponse({ entry }, 201);
        } catch (err) {
          console.error('POST /api/fingerprints error:', err);
          return jsonResponse({ error: 'Failed to save fingerprint' }, 500);
        }
      }

      return jsonResponse({ error: 'Method not allowed' }, 405);
    }

    return env.ASSETS.fetch(request);
  },
};
