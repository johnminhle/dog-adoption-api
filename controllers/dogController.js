const Dog = require('../models/dogModel');
const User = require('../models/userModel');

module.exports.dog_registration = async(req, res) => {
    const {userId, name, description} = req.body;
    try {
        const dog = await Dog.create({name, description});
        const user = await User.findById(userId);
        user.registeredDogs.push(dog._id);
        await user.save();
        res.status(201).json({message: 'dog created'});
    } catch(err) {
        console.log(err);
    }
}

module.exports.dog_adoption = async(req, res) => {
    const { userId, dogId } = req.body;
    try {
        const user = await User.findById(userId);
        const dog = await Dog.findById(dogId);
        if (dog) {
            if (dog.adoptedStatus === true) {
                res.status(400).json({message: 'dog is already adopted'});
            }
            if (user.registeredDogs.some(id => id.toString() === dog._id.toString())) {
                res.status(400).json({message: 'you cannot adopt your registered dogs'});
            } else {
                user.adoptedDogs.push(dog._id);
                dog.adoptedStatus = true;
                await user.save();
                await dog.save();
                res.status(200).json({message: 'you adopted a new dog'});
            }
        } else {
            res.status(400).json({message: 'invalid dog id'});
        }
    } catch (err) {
        console.log(err);
    }
}

module.exports.dog_remove = async(req, res) => {
    const {userId, dogId} = req.body;
    const user = await User.findById(userId);
    const dog = await Dog.findById(dogId);
    if (user.registeredDogs.some(id => id.toString() === dogId.toString())) {
        try {
            await Dog.findByIdAndDelete(dog._id);
            user.registeredDogs = user.registeredDogs.filter(id => id.toString() !== dogId.toString());
            await user.save();
            res.status(200).json({message: 'you deleted a dog'});
        } catch (err) {
            console.log(err);
        }
    } else {
        console.log('error');
    }
}

module.exports.dog_list_registered = async(req, res) => {
    const {userId, status, page = 0} = req.body;
    const user = await User.findById(userId);
    let filter = {
        _id: { $in: user.registeredDogs }
    };

    if (status !== null) {
        filter.adoptedStatus = status === 'true';
    }

    const limit = 5;
    const skip = page * limit;
    try {
        const dogDetails = await Dog.find(filter)
            .skip(skip)
            .limit(limit);
        res.status(200).json({dogDetails});
        
    } catch (err) {
        console.log(err);
    }
}

module.exports.dog_list_adopted = async(req, res) => {
    const {userId, page = 0} = req.body;
    const user = await User.findById(userId);
    const limit = 5;
    const skip = page * limit;
    try {
        const dogDetails = await Dog.find({
            _id: { $in: user.adoptedDogs }
        }).skip(skip).limit(limit);
        res.status(200).json({dogDetails});
        
    } catch (err) {
        console.log(err);
    }
}