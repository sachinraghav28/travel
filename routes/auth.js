const express = require('express');
const passport = require('passport');
const router = express.Router();
const User = require('../models/user');

// Register route
router.get('/register', (req, res) => {
    res.render('auth/register');
});

router.post('/register', (req, res) => {
    const { username, password, nationality, travelStyle, favoriteContinent } = req.body;
    const newUser = new User({ username, password, nationality, travelStyle, favoriteContinent });

    newUser.save()
        .then(() => {
            req.flash('success_msg', 'You are now registered and can log in');
            res.redirect('/login');
        })
        .catch(err => {
            req.flash('error_msg', 'Error registering user');
            res.redirect('/register');
        });
});

// Login route
router.get('/login', (req, res) => {
    res.render('auth/login');
});

router.post('/login', passport.authenticate('local', {
    successRedirect: '/',
    failureRedirect: '/login',
    failureFlash: true
}));

// Logout route
router.get('/logout', (req, res) => {
    req.logout((err) => {
        if (err) { return next(err); }
        req.flash('success_msg', 'You are logged out');
        res.redirect('/login');
    });
});

module.exports = router;