const express = require("express");

const router = express.Router();

const {
    addCandidate,
    getCandidates,
    shortlistCandidates
} = require("../controllers/candidateController");

router.post("/", addCandidate);

router.get("/", getCandidates);

router.post("/match", shortlistCandidates);

module.exports = router;