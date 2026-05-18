const matchCandidates = (candidates, job) => {

    return candidates.map(candidate => {

        const matchedSkills = candidate.skills.filter(skill =>
            job.requiredSkills.includes(skill)
        );

        const score =
            matchedSkills.length / job.requiredSkills.length;

        return {
            ...candidate._doc,
            matchedSkills,
            matchScore: Math.round(score * 100)
        };

    }).filter(candidate =>
        candidate.experience >= job.minExperience
    )
    .sort((a, b) => b.matchScore - a.matchScore);
};

module.exports = matchCandidates;