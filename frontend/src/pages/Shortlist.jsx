import { useState } from "react";

import JobForm from "../components/JobForm";
import CandidateCard from "../components/CandidateCard";

function Shortlist() {

    const [candidates, setCandidates] = useState([]);

    const [aiResult, setAiResult] = useState("");

    return (

        <div className="container">

            <JobForm
                setCandidates={setCandidates}
                setAiResult={setAiResult}
            />

            <div className="cards">

                {candidates.map((candidate, index) => (

                    <CandidateCard
                        key={index}
                        candidate={candidate}
                    />

                ))}

            </div>

            {aiResult && (

                <div className="ai-box">

                    <h2>AI Recommendation</h2>

                    <p>{aiResult}</p>

                </div>

            )}

        </div>
    )
}

export default Shortlist;