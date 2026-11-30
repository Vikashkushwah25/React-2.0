
import React from "react";
import "./index.css";

const App = () => {
  const jobs = [
    {
      id: 1,
      companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHnHvChdlVVM5_ke9uQ-ptF6Ts9n7B2B7vzYq8qR3vMA&s",
      companyName: "Google",
      role: "Frontend Developer",
      jobType: "Full-Time",
      experienceLevel: "Entry Level",
      salary: "₹6 - 10 LPA",
      location: "Bangalore, India",
    },
    {
      id: 2,
      companyLogo: "https://logo.clearbit.com/microsoft.com",
      companyName: "Microsoft",
      role: "Software Engineer",
      jobType: "Full-Time",
      experienceLevel: "Experienced",
      salary: "₹12 - 18 LPA",
      location: "Hyderabad, India",
    },
    {
      id: 3,
      companyLogo: "https://logo.clearbit.com/amazon.com",
      companyName: "Amazon",
      role: "UI/UX Designer",
      jobType: "Contract",
      experienceLevel: "Entry Level",
      salary: "₹4 - 7 LPA",
      location: "Pune, India",
    },
    {
      id: 4,
      companyLogo: "https://logo.clearbit.com/infosys.com",
      companyName: "Infosys",
      role: "Backend Developer",
      jobType: "Full-Time",
      experienceLevel: "Experienced",
      salary: "₹8 - 14 LPA",
      location: "Indore, India",
    },
    {
      id: 5,
      companyLogo: "https://logo.clearbit.com/spotify.com",
      companyName: "Spotify",
      role: "Data Analyst",
      jobType: "Remote",
      experienceLevel: "Entry Level",
      salary: "₹5 - 9 LPA",
      location: "Remote, India",
    },
    {
      id: 6,
      companyLogo: "https://logo.clearbit.com/adobe.com",
      companyName: "Adobe",
      role: "Full Stack Developer",
      jobType: "Part-Time",
      experienceLevel: "Experienced",
      salary: "₹10 - 16 LPA",
      location: "Noida, India",
    },
  ];

  return (
    <div className="container">
      {jobs.map((job) =>(
        <div className="card" key={job.id}>
          <div className="top">
            <img src={job.companyLogo} alt={job.companyName + " logo"} />
          </div>

          <div className="center">
            <div className="text">
              <h2>{job.companyName}</h2>
              <h6>5 days ago</h6>
            </div>

            <h3 id="role">{job.role}</h3>
            <p id="jobTime">
              {job.jobType} | {job.experienceLevel}
            </p>
          </div>

          <div className="bottom">
            <div id="bottom">
              <div>
                <h3>{job.salary}</h3>
                <p>{job.location}</p>
              </div>
              <button id="button">Apply Now</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;
