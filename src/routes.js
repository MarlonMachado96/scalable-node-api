const express = require('express');
const authRoutes = require('./routes/authRoutes');
const noSqlRoutes = require('./routes/noSqlRoutes');
const userRoutes = require('./routes/userRoutes');
const authMiddleware = require('./middlewares/authMiddleware');

const router = express.Router();
router.use('/auth', authRoutes);
router.use('/users', authMiddleware, userRoutes);
router.use('/', authMiddleware, noSqlRoutes);

module.exports = router;
