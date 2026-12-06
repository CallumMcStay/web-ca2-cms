import express from 'express';
import Task from './songModel';
import asyncHandler from 'express-async-handler';

const router = express.Router(); // eslint-disable-line

// Get a user's songs
router.get('/', async (req, res) => {
    console.log(req.user);
    const songs = await Task.find({ userId: `${req.user._id}`});
    res.status(200).json(songs);
});

// create a song
router.post('/', asyncHandler(async (req, res) => {
    const newTask = req.body;
    newTask.userId = req.user._id;
    const song = await Task(newTask).save();
    res.status(201).json(song);
}));

//Update Task
router.put('/:id', async (req, res) => {
    if(req.body._id) delete req.body._id;
    const result = await Task.updateOne({
        _id: req.params.id,
    }, req.body);
    if (result.matchedCount) {
        res.status(200).json({ code:200, msg: 'Task Updated Successfully' });
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Task' });
    }
});

//Delete Task
router.delete('/:id', async (req, res) => {
    const result = await Task.deleteOne({
        _id: req.params.id,
    });
     if (result.deletedCount) {
        res.status(204).json();
    } else {
        res.status(404).json({ code: 404, msg: 'Unable to find Task' });
    }
});

router.get('/user/:uid', async (req, res) => {
    const songs = await Task.find({ userId: `${req.params.uid}`}).populate('userId', 'username');
    res.status(200).json(songs);
});

export default router;
