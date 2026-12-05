import { createHash, createHmac, randomBytes, randomInt } from 'node:crypto';
import { isIP } from 'node:net';
import { get, list, put } from '@vercel/blob';
import budaya from '../src/data/kuis.json' with { type: 'json' };
import kamus from '../src/data/kamus.json' with { type: 'json' };

function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function questions(mode) {
  if (mode === 'budaya') return budaya;
  return shuffled(kamus).slice(0, 10).map(entry => {
    const others = shuffled([...new Set(kamus.map(word => word.arti))].filter(meaning => meaning !== entry.arti));
    const pilihan = shuffled([entry.arti, ...others.slice(0, 3)]);
    return { kategori: 'Tebak kata', pertanyaan: 'Apa arti “' + entry.kata + '”?', pilihan,
      jawabanBenar: pilihan.indexOf(entry.arti), penjelasan: entry.contohNgapak + ' (' + entry.contohIndo + ')' };
  });
}

async function read(path) {
  const file = await get(path, { access: 'private', useCache: false });
  if (!file) return null;
  return new Response(file.stream).json();
}

async function loadAttempt(path, owner) {
  const record = await read(path + '/start.json');
  if (!record || record.owner !== owner) return record;
  const { blobs } = await list({ prefix: path + '/answers/' });
  const latest = blobs.map(blob => blob.pathname).sort().pop();
  if (latest) Object.assign(record, await read(latest));
  return record;
}

function present(record, owner) {
  if (!record) return { status: 'new' };
  if (record.owner !== owner) return { status: 'locked' };
  const { answers, questions, score, best } = record;
  const index = answers.length;
  if (index === questions.length) return { status: 'done', score, best, total: index };
  const { kategori, pertanyaan, pilihan } = questions[index];
  return { status: 'active', index, total: questions.length, kategori, pertanyaan, pilihan };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  const mode = req.query.mode;
  if (!['budaya', 'kamus'].includes(mode)) return res.status(400).end();
  if (!['GET', 'POST'].includes(req.method)) return res.status(405).end();
  if (req.method === 'POST' && (req.headers.origin !== 'https://' + req.headers.host ||
    !req.headers['content-type']?.startsWith('application/json'))) return res.status(403).end();

  try {
    const ip = req.headers['x-vercel-forwarded-for']?.split(',')[0]?.trim();
    if (!isIP(ip || '') || !process.env.QUIZ_IP_SECRET) return res.status(503).end();
    const key = createHmac('sha256', process.env.QUIZ_IP_SECRET).update(ip).digest('hex');
    const path = 'quiz/v1/' + mode + '/' + key;
    let cookie = req.headers.cookie?.match(/(?:^|; )__Host-quiz=([0-9a-f]{64})(?:;|$)/)?.[1];
    if (!cookie) {
      if (req.method === 'POST') return res.status(403).end();
      cookie = randomBytes(32).toString('hex');
      res.setHeader('Set-Cookie', '__Host-quiz=' + cookie + '; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=31536000');
    }
    const owner = createHash('sha256').update(cookie).digest('hex');
    const current = await loadAttempt(path, owner);
    const state = present(current, owner);
    if (req.method === 'GET' || state.status === 'locked') return res.json(state);
    const body = req.body ?? {};
    let record;
    let feedback;
    if (body.action === 'start') {
      if (current) return res.json(state);
      record = { owner, questions: questions(mode), answers: [], score: 0, streak: 0, best: 0 };
    } else if (body.action === 'answer') {
      if (state.status !== 'active' || body.index !== state.index) return res.status(409).json(state);
      record = current;
      const q = record.questions[state.index];
      if (!Number.isInteger(body.choice) || body.choice < 0 || body.choice >= q.pilihan.length) return res.status(400).end();
      const correct = q.jawabanBenar === body.choice;
      record.answers.push(body.choice);
      record.score += Number(correct);
      record.streak = correct ? record.streak + 1 : 0;
      record.best = Math.max(record.best, record.streak);
      record.updatedAt = new Date().toISOString();
      feedback = { correct, answer: q.pilihan[q.jawabanBenar], explanation: q.penjelasan };
    } else return res.status(400).end();

    try {
      const destination = body.action === 'start' ? path + '/start.json'
        : path + '/answers/' + String(record.answers.length).padStart(4, '0') + '.json';
      const { answers, score, streak, best, updatedAt } = record;
      const payload = body.action === 'start' ? record : { answers, score, streak, best, updatedAt };
      await put(destination, JSON.stringify(payload), { access: 'private', addRandomSuffix: false,
        allowOverwrite: false, contentType: 'application/json' });
    } catch (error) {
      const latest = await loadAttempt(path, owner);
      if (latest && (!current || latest.answers.length > state.index)) return res.status(409).json(present(latest, owner));
      throw error;
    }
    return res.json({ ...present(record, owner), feedback });
  } catch (error) {
    console.error('Quiz storage unavailable', error.name);
    return res.status(503).end();
  }
}

