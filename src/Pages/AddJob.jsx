import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddJob = () => {

    const [job, setJob] = useState({
        title: "",
        industry: "",
        payscale: "",
        experience: "",
        joiningDate: ""
    });

    const navigate = useNavigate();


    const handleChange = (e) => {
        setJob({
            ...job,
            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        axios.post("http://localhost:3000/jobs", job)
            .then(() => {
                alert("Job Added Successfully");
                navigate("/");
            });
    };

    return (
        <>
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card shadow border-0">
                            <div className="card-body p-4">
                                <h2 className="text-center text-success fw-bold mb-4">
                                    Add New Job
                                </h2>
                                <form onSubmit={handleSubmit}>


                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Job Title
                                        </label>

                                        <input
                                            type="text"
                                            name="title"
                                            placeholder="Enter Job Title"
                                            onChange={handleChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>


                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Industry
                                        </label>

                                        <input
                                            type="text"
                                            name="industry"
                                            placeholder="Enter Industry"
                                            onChange={handleChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>


                                    <div className="mb-3">
                                        <label className="form-label fw-semibold"> Payscale</label>

                                        <input
                                            type="text"
                                            name="payscale"
                                            placeholder="Enter Payscale"
                                            onChange={handleChange}
                                            className="form-control"
                                            required />
                                    </div>


                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">
                                            Experience Required
                                        </label>

                                        <input
                                            type="number"
                                            name="experience"
                                            placeholder="Enter Experience"
                                            onChange={handleChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>


                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">
                                            Expected Joining Date
                                        </label>

                                        <input
                                            type="date"
                                            name="joiningDate"
                                            onChange={handleChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>


                                    <button type="submit"
                                        className="btn btn-success w-100" >
                                        Add Job</button>

                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AddJob;