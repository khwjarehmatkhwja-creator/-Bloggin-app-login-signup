const { Router } = require('express');
const User = require('../models/user');

const router = Router();

router.get('/signin', (req, res) => {
    return res.render('signin');
});

router.get('/signup', (req, res) => {
    return res.render('signup');
});  

// New route for /users/home
router.get('/home', (req, res) => {
    return res.render('home');
});

// This should be POST instead of GET to handle form submission
router.post('/signin', async (req, res) => {
    const { email, password } = req.body;
    console.log(email, password);

    const user = await User.matchPassword(email, password);
    console.log('user', user);
        
    return res.redirect('/users/home');
});

router.post('/signup', async (req, res) => {
    const { fullname, email, password } = req.body;
    await User.create({
        fullname,
        email,
        password
    });

    // Redirect to /users/home after signup
    return res.redirect('/users/home');
});

module.exports = router;
