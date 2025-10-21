const express = require('express');
const router = express.Router();
const { loginUser, registerUser, ensureAdminDev } = require('../controllers/userController');

router.post('/login', loginUser);
router.post('/register', registerUser);
router.post('/ensure-admin', ensureAdminDev);

module.exports = router;