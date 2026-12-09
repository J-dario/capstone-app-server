import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./userModel.js";

dotenv.config();
const url = process.env.MONGODB_URI;

mongoose.connect(url)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });

export const fetch = async (req, res)=>{
    try {
        const users = await User.find();
        if(users.length === 0) {
            return res.status(404).json({ message: "User Not Found." });
        }
        res.status(200).json(users);

    } catch(error){
        res.status(500).json({ error: "Internal Server error." });
    }
}

export const create = async (req, res)=>{
    try {
        const userData = new User(req.body);
        const {email}= userData;

        const userExist = await User.findOne({email})
        if(userExist){
            return res.status(400).json({message: "User already exists."})
        }
        const savedUser = await userData.save();
        res.status(200).json(savedUser);
    } catch (error) {
        res.status(500).json({ error: "Internal Server error." });
    }
}

export const update = async (req, res)=>{
    try {
        const id = req.params.id;
        const userExist = await User.findOne({_id:id})
        if (!userExist){
            return res.status(404).json({ message: "User Not Found." });
        }
        const updateUser = await User.findByIdAndUpdate(id, req.body, {new:true})
        res.status(201).json(updateUser);
    } catch (error) {
        res.status(500).json({ error: "Internal Server error." });
    }
}

export const deleteUser = async (req, res)=>{
    try {
        const id = req.params.id;
        const userExist = await User.findOne({_id:id})
        if (!userExist){
            return res.status(404).json({ message: "User Not Found." });
        }
        const updateUser = await User.findByIdAndDelete(id)
        res.status(201).json({ message: "User Deleted Successfully." });
    } catch (error) {
        res.status(500).json({ error: "Internal Server error." });
    }
}

export const fetchUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const user = await User.findOne({
            name,
            email,
            password
        });

        if (!user) {
            return res.status(404).json({ message: "User Not Found." });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({ error: "Internal Server error." });
    }
};

export const getFavouriteSounds = async (req, res) => {
    try {
        const id = req.params.id;

        const user = await User.findById(id).select("favouriteSounds");

        if (!user) {
            return res.status(404).json({ message: "User Not Found." });
        }

        res.status(200).json(user.favouriteSounds);

    } catch (error) {
        res.status(500).json({ error: "Internal Server error." });
    }
};

export const updateFavouriteSounds = async (req, res) => {
    try {
        const id = req.params.id;
        const { favouriteSounds } = req.body;

        if (!Array.isArray(favouriteSounds)) {
            return res.status(400).json({
                message: "favouriteSounds must be an array."
            });
        }

        const user = await User.findByIdAndUpdate(
            id,
            { favouriteSounds },
            { new: true, runValidators: true }
        ).select("favouriteSounds");

        if (!user) {
            return res.status(404).json({ message: "User Not Found." });
        }

        res.status(200).json(user.favouriteSounds);

    } catch (error) {
        res.status(500).json({ error: "Internal Server error." });
    }
};