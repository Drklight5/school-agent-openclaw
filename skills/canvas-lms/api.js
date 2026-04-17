"use strict";

const axios = require('axios');

function getClient() {
  const token = process.env.CANVAS_TOKEN || process.env.CANVAS_API_TOKEN || process.env.CANVAS_TOKEN;
  const base = (process.env.CANVAS_URL || process.env.CANVAS_API_URL || '').replace(/\/$/, '');
  if (!token) throw new Error('Missing CANVAS_TOKEN (set CANVAS_TOKEN in env or .env)');
  if (!base) throw new Error('Missing CANVAS_URL (set CANVAS_URL in env or .env)');

  const instance = axios.create({
    baseURL: base + '/api/v1',
    headers: {
      Authorization: `Bearer ${token}`,
      'User-Agent': 'openclaw-canvas-skill/0.1'
    },
    timeout: 30000
  });

  // simple paginator: follow Link header for rel="next"
  instance.paginate = async function (path, params) {
    let url = path;
    const results = [];
    let next = url;
    const seen = new Set();
    while (next && !seen.has(next)) {
      seen.add(next);
      const res = await instance.get(next, { params });
      if (Array.isArray(res.data)) results.push(...res.data);
      else results.push(res.data);
      // follow Link header
      const link = res.headers.link;
      next = null;
      if (link) {
        const m = link.match(/<([^>]+)>; rel="next"/);
        if (m) {
          // convert to API path relative to baseURL
          const full = m[1];
          // strip base + /api/v1
          next = full.replace(instance.defaults.baseURL.replace(/\/$/, ''), '');
        }
      }
      // for safety, stop if single-page fetch
      if (!link) break;
    }
    return results;
  };

  return instance;
}

async function listCourses() {
  const c = getClient();
  // active courses
  const res = await c.get('/courses', { params: { enrollment_state: 'active', per_page: 50 } });
  return res.data;
}

async function listAssignments(courseId) {
  if (!courseId) throw new Error('courseId required');
  const c = getClient();
  const res = await c.get(`/courses/${courseId}/assignments`, { params: { per_page: 50 } });
  return res.data;
}

async function listAnnouncements(courseId) {
  if (!courseId) throw new Error('courseId required');
  const c = getClient();
  const res = await c.get(`/announcements`, { params: { context_codes: [`course_${courseId}`], per_page: 20 } });
  return res.data;
}

module.exports = { listCourses, listAssignments, listAnnouncements };
