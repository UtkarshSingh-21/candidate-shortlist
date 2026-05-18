const Candidate = require("../models/Candidate");
const matchCandidates = require("../utils/matchLogic");

exports.addCandidate = async (req, res) => {

    try {

        const candidate = await Candidate.create(req.body);

        res.status(201).json(candidate);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};

exports.getCandidates = async (req, res) => {

    try {

        const candidates = await Candidate.find();

        res.json(candidates);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};

exports.shortlistCandidates = async (req, res) => {

    try {

        const candidates = await Candidate.find();

        const result = matchCandidates(candidates, req.body);

        res.json(result);

    } catch (error) {

        res.status(500).json({ message: error.message });

    }
};