import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {

    const [jobs, setJobs] = useState([]);

    const fetchJobs = () => {
        axios.get("http://localhost:3000/jobs")
            .then((res) => setJobs(res.data));
    };

    useEffect(() => {
        fetchJobs();
    }, []);


    const handleDelete = (id) => {
        axios.delete(`http://localhost:3000/jobs/${id}`)
            .then(() => {
                alert("Job Deleted Successfully");
                fetchJobs();
            });
    };

    return (
        <>
            <div className="container mt-4">


                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h1 className="fw-bold text-primary">
                        Job Portal
                    </h1>

                    <Link
                        to="/add"
                        className="btn btn-success">Add Job</Link>

                </div>

                <div className="row">
                    {jobs.map((job) => (
                        <div className="col-md-4 mb-4" key={job.id}>
                            <div className="card shadow h-100 border-0">
                                <div className="card-body">

                                    <h4 className="card-title fw-bold text-primary">
                                        {job.title}
                                    </h4>


                                    <p className="text-muted">
                                        {job.industry}
                                    </p>

                                    <hr />


                                    <p>
                                        <strong>Payscale:</strong> {job.payscale}
                                    </p>

                                    <p>
                                        <strong>Experience:</strong> {job.experience} Years
                                    </p>

                                    <p>
                                        <strong>Joining Date:</strong> {job.joiningDate}
                                    </p>


                                    <div className="d-flex gap-2 flex-wrap mt-3">
                                        <Link
                                            to={"/edit/${job.id}"}
                                            className="btn btn-primary btn-sm">                                            Edit
                                        </Link>

                                        <button onClick={() => handleDelete(job.id)}
                                            className="btn btn-danger btn-sm" >Delete </button>

                                        <button onClick={() => alert("Job Applied Successfully!")}
                                            className="btn btn-success btn-sm">
                                            Apply</button>

                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Home;