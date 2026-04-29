const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: 'Rooms endpoint working: get all rooms' });
});

router.post('/', (req, res) => {
    res.json({ message: 'Rooms endpoint working: create room' });
});

router.patch('/:id/status', (req, res) => {
    res.json({ message: 'Rooms endpoint working: update room status' });
});

module.exports = router;
