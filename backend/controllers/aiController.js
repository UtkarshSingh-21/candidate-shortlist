const axios = require("axios");
const Candidate = require("../models/Candidate");

exports.aiShortlist = async (req, res) => {

    try {

        const candidates = await Candidate.find();

        const prompt = `
Job Requirements:
Skills: ${req.body.requiredSkills.join(", ")}

Minimum Experience:
${req.body.minExperience} years

Candidates:

${candidates.map((c, index) => `
${index + 1}.
Name: ${c.name}

Skills: ${c.skills.join(", ")}

Experience: ${c.experience} years

Bio: ${c.bio}
`).join("\n")}

Rank the best candidates and explain why.
`;

        console.log("Sending Prompt To AI...");

        const response = await axios.post(

            "https://openrouter.ai/api/v1/chat/completions",

            {
model: "openrouter/free",
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            },

            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("AI Response Received");

        res.json(response.data);

    } catch (error) {

        console.log(
            error.response?.data || error.message
        );

        res.status(500).json({
            message: "AI Error"
        });
    }
};