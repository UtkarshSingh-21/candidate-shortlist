import { useState } from "react";
import API from "../services/api";

function CandidateForm() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        skills: "",
        experience: "",
        bio: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await API.post("/candidates", {
                ...formData,
                skills: formData.skills.split(",")
            });

            alert("Candidate Added");

            setFormData({
                name: "",
                email: "",
                skills: "",
                experience: "",
                bio: ""
            });

        } catch (error) {

            console.log(error);

        }
    };

    return (

        <form className="form" onSubmit={handleSubmit}>

            <h2>Add Candidate</h2>

            <input
                type="text"
                placeholder="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
            />

            <input
                type="email"
                placeholder="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
            />

            <input
                type="text"
                placeholder="Skills (React,Node)"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                placeholder="Experience"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
            />

            <textarea
                placeholder="Bio / Projects"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
            />

            <button type="submit">
                Add Candidate
            </button>

        </form>
    )
}

export default CandidateForm;