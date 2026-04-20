import JobCard from "./JobCard";

const JobList = ({ jobs, appliedJobs }) => {
  if (!jobs || jobs.length === 0) {
    return <p>No jobs found</p>;
  }

  return (
    <div>
      {jobs.map((job) => (
        <JobCard
          key={job._id}
          job={job}
          isApplied={appliedJobs?.has(job._id)}
        />
      ))}
    </div>
  );
};

export default JobList;




