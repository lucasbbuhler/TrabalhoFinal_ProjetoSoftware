import jwt from 'jsonwebtoken';

export function ensureAuth(req, res, next) {
  const header = req.headers.authorization || req.headers.Authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'token ausente' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    const id = payload.id || payload.sub;
    if (!id) return res.status(401).json({ error: 'token inválido: id ausente' });

    req.user = {
      id,
      role: payload.role || 'ADMIN',
      name: payload.name,
      email: payload.email,
    };

    next();
  } catch {
    res.status(401).json({ error: 'token inválido' });
  }
}

export function ensureAdmin(req, res, next) {
  if (req.user?.role === 'ADMIN') return next();
  return res.status(403).json({ error: 'sem permissão' });
}
