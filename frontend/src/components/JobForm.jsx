import { useState } from "react";
import API from "../services/api";

function JobForm({ setCandidates, setAiResult }) {

    const [job, setJob] = useState({
        requiredSkills: "",
        minExperience: ""
    });

    const handleChange = (e) => {

        setJob({
            ...job,
            [e.target.name]: e.target.value
        });
    };

    const handleMatch = async () => {

        const res = await API.post("/candidates/match", {
            requiredSkills: job.requiredSkills.split(","),
            minExperience: Number(job.minExperience)
        });

        setCandidates(res.data);
    };

    const handleAI = async () => {

        const res = await API.post("/ai/shortlist", {
            requiredSkills: job.requiredSkills.split(","),
            minExperience: Number(job.minExperience)
        });

        setAiResult(
            res.data.choices[0].message.content
        );
    };

    return (

        <div className="job-form">

            <h2>Job Requirements</h2>

            <input
                type="text"
                placeholder="Required Skills"
                name="requiredSkills"
                value={job.requiredSkills}
                onChange={handleChange}
            />

            <input
                type="number"
                placeholder="Minimum Experience"
                name="minExperience"
                value={job.minExperience}
                onChange={handleChange}
            />

            <div className="btn-group">

                <button onClick={handleMatch}>
                    Basic Match
                </button>

                <button onClick={handleAI}>
                    AI Shortlist
                </button>

            </div>

        </div>
    )
}

export default JobForm;