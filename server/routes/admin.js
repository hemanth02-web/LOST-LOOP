'use strict';
const express = require('express');
const { CATEGORIES, LOCATIONS, ROLES } = require('../constants');
const { likeEscape } = require('../util');

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Admin-only reports register: every report (active and returned) with poster and claim details. */
module.exports = function adminRoutes(db, auth) {
  const r = express.Router();
  r.use(auth.require, (req, res, next) => {
    if (!req.user.is_admin) return res.status(403).json({ error: 'Only an admin can open the reports table.' });
    next();
  });

  r.get('/items', (req, res) => {
    const q = req.query;
    const where = ['1 = 1'], params = [];
    if (q.type === 'lost' || q.type === 'found') { where.push('i.type = ?'); params.push(q.type); }
    if (q.status === 'active' || q.status === 'returned') { where.push('i.status = ?'); params.push(q.status); }
    if (CATEGORIES.some((c) => c.id === q.category)) { where.push('i.category = ?'); params.push(q.category); }
    if (LOCATIONS.includes(q.location)) { where.push('i.location = ?'); params.push(q.location); }
    if (ROLES.includes(q.role)) { where.push('u.role = ?'); params.push(q.role); }
    if (DATE_RE.test(q.from || '')) { where.push('i.date >= ?'); params.push(q.from); }
    if (DATE_RE.test(q.to || '')) { where.push('i.date <= ?'); params.push(q.to); }
    if (q.claims === 'any') where.push('(SELECT COUNT(*) FROM claims c WHERE c.item_id = i.id) > 0');
    if (q.claims === 'verified') where.push('(SELECT COUNT(*) FROM claims c WHERE c.item_id = i.id AND c.matched = 1) > 0');
    if (q.claims === 'none') where.push('(SELECT COUNT(*) FROM claims c WHERE c.item_id = i.id) = 0');
    String(q.q || '').toLowerCase().split(/\s+/).filter(Boolean).slice(0, 6).forEach((w) => {
      const like = '%' + likeEscape(w) + '%';
      where.push(`(lower(i.title) LIKE ? ESCAPE '\\' OR lower(i.description) LIKE ? ESCAPE '\\' OR lower(i.location) LIKE ? ESCAPE '\\'
        OR lower(u.name) LIKE ? ESCAPE '\\' OR lower(u.email) LIKE ? ESCAPE '\\' OR lower(i.contact) LIKE ? ESCAPE '\\' OR CAST(i.id AS TEXT) = ?)`);
      params.push(like, like, like, like, like, like, w.replace(/^#/, ''));
    });
    const SORTS = {
      new: 'i.created_at DESC, i.id DESC', old: 'i.created_at ASC, i.id ASC', date_desc: 'i.date DESC, i.created_at DESC', date_asc: 'i.date ASC, i.created_at ASC',
      az: 'i.title COLLATE NOCASE ASC', location: 'i.location COLLATE NOCASE ASC, i.date DESC', claims: 'claims DESC, i.created_at DESC'
    };
    const order = SORTS[q.sort] || SORTS.new;
    const rows = db.prepare(`SELECT i.id, i.type, i.category, i.title, i.location, i.date, i.status, i.contact, i.created_at, i.returned_at,
        i.verify_question != '' AS has_question, u.name AS poster_name, u.email AS poster_email, u.role AS poster_role,
        (SELECT COUNT(*) FROM claims c WHERE c.item_id = i.id) AS claims,
        (SELECT COUNT(*) FROM claims c WHERE c.item_id = i.id AND c.matched = 1) AS verified
      FROM items i JOIN users u ON u.id = i.user_id WHERE ${where.join(' AND ')} ORDER BY ${order} LIMIT 1000`).all(...params);
    const items = rows.map((x) => ({
      id: x.id, type: x.type, category: x.category, title: x.title, location: x.location, date: x.date, status: x.status,
      contact: x.contact, createdAt: x.created_at, returnedAt: x.returned_at || null, hasQuestion: !!x.has_question,
      poster: x.poster_name, posterEmail: x.poster_email, role: x.poster_role, claims: x.claims, verified: x.verified
    }));
    const summary = {
      total: items.length,
      lost: items.filter((i) => i.type === 'lost').length,
      found: items.filter((i) => i.type === 'found').length,
      active: items.filter((i) => i.status === 'active').length,
      returned: items.filter((i) => i.status === 'returned').length
    };
    res.json({ items, summary });
  });
  return r;
};
