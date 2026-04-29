const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
    res.json({ message: 'Auth endpoint working: login' });
});

router.post('/register', (req, res) => {
    res.json({ message: 'Auth endpoint working: register' });
});

router.get('/me', (req, res) => {
    res.json({ message: 'Auth endpoint working: me' });
});

module.exports = router;
