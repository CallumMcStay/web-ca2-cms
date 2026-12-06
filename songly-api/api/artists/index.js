import express from 'express';
import Artist from './artistModel';
import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';

const router = express.Router(); 

router.get('/', async (req, res) => {
    const artists = await Artist.find();
    res.status(200).json(artists);
});

router.post('/', asyncHandler(async (req, res) => {
    try {
        if (!req.body.artistname || !req.body.password) {
            return res.status(400).json({ success: false, msg: 'Artistname and password are required.' });
        }
        if (req.query.action === 'register') {
            await registerArtist(req, res);
        } else {
            await authenticateArtist(req, res);
        }
    } catch (error) {
        // Log the error and return a generic error message
        console.error(error);
        res.status(500).json({ success: false, msg: 'Internal server error.' });
    }
}));

async function registerArtist(req, res) {
    let pass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    if (!pass.test(req.body.password)) {
        return res.status(400).json({ success: false, msg: 'Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.' });
    }
    await Artist.create(req.body);
    res.status(201).json({ success: true, msg: 'Artist successfully created.' });
}

async function authenticateArtist(req, res) {
    const artist = await Artist.findByArtistName(req.body.artistname);
    if (!artist) {
        return res.status(401).json({ success: false, msg: 'Authentication failed. Artist not found.' });
    }

    const isMatch = await artist.comparePassword(req.body.password);
    if (isMatch) {
        const token = jwt.sign({ artistname: artist.artistname }, process.env.SECRET);
        res.status(200).json({ success: true, token: 'BEARER ' + token });
    } else {
        res.status(401).json({ success: false, msg: 'Wrong password.' });
    }
}


export default router;