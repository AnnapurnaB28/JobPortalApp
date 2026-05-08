import { Link } from "react-router-dom";

const JobCard = ({ job, onDelete }) => {
    return (
        <div className="card shadow-sm border-0 mb-5">

            <div className="card-body">
                <h4 className="card-title fw-bold text-primary">{job.title}   </h4>
                <p className="text-muted mb-2"> Industry: {job.industry}   </p>

                <hr />


                <p className="mb-1"><strong>Payscale:</strong> {job.payscale}</p>

                <p className="mb-1"><strong>Experience:</strong> {job.experience} Years</p>

                <p className="mb-3"><strong>Joining:</strong> {job.joiningDate}</p>


                <div className="d-flex gap-2 flex-wrap">

                    <Link
                        to={"/edit/${job.id}"}
                        className="btn btn-sm btn-primary"> Edit</Link>

                    <button onClick={() => onDelete(job.id)}
                        className="btn btn-sm btn-danger">Delete </button>

                    <button onClick={() => alert("Applied for ${job.title}")}
                        className="btn btn-sm btn-success"> Apply </button>

                </div>

            </div>
        </div>
    );
};

export default JobCard;