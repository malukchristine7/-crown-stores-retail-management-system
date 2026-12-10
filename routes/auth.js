const router = require('express').Router();
const bcrypt = require('bcryptjs');
const db = require('../config/db');
const { requireGuest } = require('../middleware/auth');

router.get('/login', requireGuest, (req, res) => res.render('login', { title: 'Sign in' }));

router.post('/login', requireGuest, async (req, res, next) => {
  try {
    const email = (req.body.email || '').trim().toLowerCase();
    const [rows] = await db.execute('SELECT id,name,email,password,role FROM users WHERE email=?', [email]);
    if (!rows.length || !(await bcrypt.compare(req.body.password || '', rows[0].password))) {
      req.flash('error', 'Invalid email or password.');
      return res.redirect('/login');
    }
    const { password, ...user } = rows[0];
    req.session.user = user;
    res.redirect('/dashboard');
  } catch (err) { next(err); }
});

router.post('/logout', (req, res) => req.session.destroy(() => res.redirect('/login')));
module.exports = router;
