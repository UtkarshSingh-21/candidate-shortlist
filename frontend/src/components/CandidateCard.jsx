function CandidateCard({ candidate }) {

    return (

        <div className="card">

            <h3>{candidate.name}</h3>

            <p>{candidate.email}</p>

            <p>
                <strong>Skills:</strong>
                {" "}
                {candidate.skills.join(", ")}
            </p>

            <p>
                <strong>Experience:</strong>
                {" "}
                {candidate.experience} years
            </p>

            {candidate.matchScore !== undefined && (

                <div className="score">

                    Match Score:
                    {" "}
                    {candidate.matchScore}%

                </div>

            )}

        </div>
    )
}

export default CandidateCard;