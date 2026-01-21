const express = require ("express"); 
const getAlluser = async (req,res) => {
    try {
        const db = await connectDB();
        const users = await db
            .collection('users')
            .find({})
            .toArray();

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: 'Error getting users',
            error: error.message
        });
    }
const createUser = async (req,res) => {
     try {
        const { username, password } = req.body;

        const db = await connectDB();
        const result = await db.collection('users').insertOne({
            username,
            password,
            createDate: new Date()
        });

        res.status(201).json({
            message: 'User added successfully',
            data: result
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error adding user',
            error: error.message
        });
    }
};
module.exports = {
    getAlluser, createUser
}
}
