const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const placement = require('../models/Placement')

const createplacement = async(req, res) => {
    try {
        const placement = new Placement(req.body);
        await placement.save();
        res.status(201).json(placement);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
};

const getplacementGetAll = async(req, res) => {
    try {
        const placement = new getplacementGetAll(req.body);
        await placement.save();
        res.status(201).json(t);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
};

module.exports = {createplacement, getplacementGetAll};