import express from 'express';
import cors from 'cors';
import { v4 as uuid } from 'uuid';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// In-memory data stores (for demo purposes only)
const users = [
  {
    id: uuid(),
    name: 'Admin',
    email: 'admin@dance.com',
    phone: '0000000000',
    password: 'admin123',
    role: 'admin',
  },
];

const classes = [
  { id: uuid(), name: 'Ballet Basics', instructor: 'Sarah Johnson', time: '10:00 AM', duration: '60 min', level: 'Beginner', students: 15, icon: '🩰' },
  { id: uuid(), name: 'Hip Hop Moves', instructor: 'Mike Chen', time: '2:00 PM', duration: '45 min', level: 'Intermediate', students: 20, icon: '🎤' },
];

const events = [
  { id: uuid(), name: 'Annual Dance Competition', date: '2024-03-15', location: 'Main Hall', status: 'Upcoming', icon: '🏆' },
  { id: uuid(), name: 'Spring Recital', date: '2024-04-20', location: 'Theater', status: 'Planning', icon: '🎭' },
];

const staff = [
  { id: uuid(), name: 'Sarah Johnson', role: 'Ballet Instructor', email: 'sarah@dance.com', phone: '555-0101', avatar: '👩‍🏫' },
  { id: uuid(), name: 'Mike Chen', role: 'Hip Hop Instructor', email: 'mike@dance.com', phone: '555-0102', avatar: '👨‍🏫' },
];

const reviews = [
  { id: uuid(), student: 'Alice Johnson', class: 'Ballet Basics', rating: 5, comment: 'Amazing class!', date: '2024-01-15', status: 'approved' },
  { id: uuid(), student: 'Mike Wilson', class: 'Hip Hop Moves', rating: 4, comment: 'Great energy!', date: '2024-01-14', status: 'approved' },
];

const contactMessages = [];

// Helper
const makeToken = (email) => `mock-token-${Buffer.from(email).toString('base64')}`;

// Auth routes
app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, password, role = 'user' } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' });
  }
  const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(409).json({ message: 'Email already registered' });
  }
  const newUser = { id: uuid(), name, email, phone: phone || '', password, role };
  users.push(newUser);
  const token = makeToken(email);
  return res.json({ token, user: { id: newUser.id, name, email, role } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid email or password' });
  if (role && role !== user.role) return res.status(403).json({ message: 'Role mismatch' });
  const token = makeToken(email);
  return res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.get('/api/auth/verify', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'Unauthorized' });
  return res.json({ valid: true });
});

app.post('/api/auth/forgot-password', (req, res) => {
  return res.json({ message: 'Password reset link (mock) sent' });
});

app.post('/api/auth/reset-password', (req, res) => {
  return res.json({ message: 'Password reset (mock) successful' });
});

// Dashboard stats
app.get('/api/admin/dashboard/stats', (req, res) => {
  const stats = {
    totalClasses: classes.length,
    totalEvents: events.length,
    trainers: staff.length,
    activeStudents: 15,
    reviews: reviews.length,
    enrollments: classes.reduce((sum, c) => sum + (c.students || 0), 0),
  };
  res.json(stats);
});

// Classes CRUD
app.get('/api/admin/classes', (req, res) => res.json({ classes }));
app.post('/api/admin/classes', (req, res) => {
  const payload = { ...req.body, id: uuid() };
  classes.push(payload);
  res.json({ class: payload });
});
app.put('/api/admin/classes/:id', (req, res) => {
  const idx = classes.findIndex((c) => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Class not found' });
  classes[idx] = { ...classes[idx], ...req.body };
  res.json({ class: classes[idx] });
});
app.delete('/api/admin/classes/:id', (req, res) => {
  const idx = classes.findIndex((c) => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Class not found' });
  const removed = classes.splice(idx, 1)[0];
  res.json({ deleted: removed.id });
});

// Events CRUD
app.get('/api/admin/events', (req, res) => res.json({ events }));
app.post('/api/admin/events', (req, res) => {
  const payload = { ...req.body, id: uuid() };
  events.push(payload);
  res.json({ event: payload });
});
app.put('/api/admin/events/:id', (req, res) => {
  const idx = events.findIndex((e) => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Event not found' });
  events[idx] = { ...events[idx], ...req.body };
  res.json({ event: events[idx] });
});
app.delete('/api/admin/events/:id', (req, res) => {
  const idx = events.findIndex((e) => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Event not found' });
  const removed = events.splice(idx, 1)[0];
  res.json({ deleted: removed.id });
});

app.get('/api/admin/events/:id/reviews', (req, res) => {
  const eventReviews = reviews.filter((r) => r.eventId === req.params.id);
  res.json({ reviews: eventReviews });
});

// Staff CRUD
app.get('/api/admin/staff', (req, res) => res.json({ staff }));
app.post('/api/admin/staff', (req, res) => {
  const payload = { ...req.body, id: uuid() };
  staff.push(payload);
  res.json({ staff: payload });
});
app.put('/api/admin/staff/:id', (req, res) => {
  const idx = staff.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Staff not found' });
  staff[idx] = { ...staff[idx], ...req.body };
  res.json({ staff: staff[idx] });
});
app.delete('/api/admin/staff/:id', (req, res) => {
  const idx = staff.findIndex((s) => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Staff not found' });
  const removed = staff.splice(idx, 1)[0];
  res.json({ deleted: removed.id });
});

// Reviews
app.get('/api/admin/reviews', (req, res) => res.json({ reviews }));
app.put('/api/admin/reviews/:id/status', (req, res) => {
  const idx = reviews.findIndex((r) => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Review not found' });
  reviews[idx].status = req.body.status || reviews[idx].status;
  res.json({ review: reviews[idx] });
});
app.delete('/api/admin/reviews/:id', (req, res) => {
  const idx = reviews.findIndex((r) => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Review not found' });
  const removed = reviews.splice(idx, 1)[0];
  res.json({ deleted: removed.id });
});

// Public contact endpoint
app.post('/api/contact', (req, res) => {
  const payload = { ...req.body, id: uuid(), createdAt: new Date().toISOString(), status: 'new' };
  contactMessages.push(payload);
  res.json({ message: 'Message received', contact: payload });
});

app.get('/', (_req, res) => res.send('Dance React mock backend is running'));

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

