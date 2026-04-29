const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: 'Tickets endpoint working: get all tickets' });
});

router.post('/', (req, res) => {
    res.json({ message: 'Tickets endpoint working: create ticket' });
});

router.patch('/:id', (req, res) => {
    res.json({ message: 'Tickets endpoint working: update ticket' });
});

module.exports = router;
