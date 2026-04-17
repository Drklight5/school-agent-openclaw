#!/usr/bin/env node
"use strict";

require('dotenv').config();
const api = require('./api');

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) return usage();
  const cmd = args[0];
  try {
    switch (cmd) {
      case 'list-courses': {
        const courses = await api.listCourses();
        console.log(JSON.stringify(courses.map(c => ({ id: c.id, name: c.name, course_code: c.course_code, start_at: c.start_at, end_at: c.end_at })), null, 2));
        break;
      }
      case 'list-assignments': {
        const courseId = args[1];
        if (!courseId) return console.error('Usage: list-assignments <course_id>');
        const assignments = await api.listAssignments(courseId);
        console.log(JSON.stringify(assignments.map(a => ({ id: a.id, name: a.name, due_at: a.due_at })), null, 2));
        break;
      }
      case 'list-announcements': {
        const courseId = args[1];
        if (!courseId) return console.error('Usage: list-announcements <course_id>');
        const anns = await api.listAnnouncements(courseId);
        console.log(JSON.stringify(anns, null, 2));
        break;
      }
      default:
        usage();
    }
  } catch (err) {
    console.error('Error:', err.message || err);
    process.exit(2);
  }
}

function usage() {
  console.log('Canvas LMS skill CLI');
  console.log('Commands:');
  console.log('  list-courses');
  console.log('  list-assignments <course_id>');
  console.log('  list-announcements <course_id>');
  process.exit(1);
}

main();
