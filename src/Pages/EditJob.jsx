import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditJob = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState({
        title: "",
        industry: "",
        payscale: "",
        experience: "",
        joiningDate: ""
    });

    // ffetching
    useEffect(() => {
        axios.get(`http://localhost:3000/jobs/${id}`)
            .then((res) => setJob(res.data));
    }, [id]);


    const handleChange = (e) => {
        setJob({
            ...job,
            [e.target.name]: e.target.value
        });
    };


    const handleUpdate = (e) => {
        e.preventDefault();

        axios.put(`http://localhost:3000/jobs/${id}`, job)
            .then(() => {
                alert("Job Updated Successfully");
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
                                <h2 className="text-center text-primary fw-bold mb-4">
                                    Edit Job
                                </h2>


                                <form onSubmit={handleUpdate}>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Job Title </label>
                                        <input
                                            type="text"
                                            name="title"
                                            value={job.title}
                                            onChange={handleChange}
                                            placeholder="Enter Job Title"
                                            className="form-control"
                                            required />
                                    </div>


                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">Industry</label>
                                        <input
                                            type="text"
                                            name="industry"
                                            value={job.industry}
                                            onChange={handleChange}
                                            placeholder="Enter Industry"
                                            className="form-control"
                                            required />
                                    </div>


                                    <div className="mb-3">
                                        <label className="form-label fw-semibold">  Payscale </label>
                                        <input
                                            type="text"
                                            name="payscale"
                                            value={job.payscale}
                                            onChange={handleChange}
                                            placeholder="Enter Payscale"
                                            className="form-control"
                                            required />
                                    </div>


                                    <div className="mb-3">
                                        <label className="form-label fw-semibold"> Experience </label>
                                        <input
                                            type="number"
                                            name="experience"
                                            value={job.experience}
                                            onChange={handleChange}
                                            placeholder="Enter Experience"
                                            className="form-control"
                                            required />
                                    </div>


                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">   Joining Date   </label>
                                        <input
                                            type="date"
                                            name="joiningDate"
                                            value={job.joiningDate}
                                            onChange={handleChange}
                                            className="form-control"
                                            required />
                                    </div>


                                    <button type="submit" className="btn btn-primary w-100">Update Job</button>

                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default EditJob;