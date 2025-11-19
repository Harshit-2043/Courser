// // lms-backend/routes/auth.routes.js
// const express = require('express');
// const { registerUser, loginUser } = require('../controllers/auth.controller');
// const router = express.Router();

// router.post('/register', registerUser);
// router.post('/login', loginUser);

// module.exports = router;

// lms-backend/routes/auth.routes.js
const express = require('express');
// Ensure the path to the controller is correct
const { registerUser, loginUser } = require('../controllers/auth.controller'); 
const router = express.Router(); // <--- This creates the function Express needs

router.post('/Signup', registerUser);
router.post('/Login', loginUser);

module.exports = router; // <--- CRITICAL: Must export the router instance