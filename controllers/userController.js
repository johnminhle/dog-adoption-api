const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const key = process.env.JWT_KEY;

const maxAge = 60 * 60 * 24
const createToken = (id) => {
    return jwt.sign({ id }, key, {
        expiresIn: maxAge
    })
}

module.exports.signup = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.create({ username, password});
        res.status(201).json({ message: 'user created successfully'});
    } catch (err) {
        console.log(err);
    }
}

module.exports.login = async(req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.login(username, password);
        const token = createToken(user._id);
        res.cookie('jwt', token, { httpOnly: true, maxAge: maxAge * 1000});
        res.status(200).json({message: 'you are logged in'});
    } catch (err) {
        res.status(400).json({});
    }
}