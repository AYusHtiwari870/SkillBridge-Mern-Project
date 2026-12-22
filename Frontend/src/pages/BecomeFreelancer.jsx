import { useState } from "react";
import styles from "./BecomeFreelancer.module.css";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
const emptyProject = { title: "", details: "", link: "" };

function Field({ label, name, ...props }) {
  return (
    <div className={styles.field}>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} {...props} />
    </div>
  );
}

const BecomeFreelancer = () => {
  const [form, setForm] = useState({
    bio: "",
    skills: "",
    hourlyRate: "",
    experience: "",
    location: "",
    expertise: "",
  });

  const navigate = useNavigate();

  const [projects, setProjects] = useState([{ ...emptyProject }]);
  const [profilePic, setProfilePic] = useState(null);
  const [resume, setResume] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleProjectChange = (index, e) => {
    const updated = [...projects];
    updated[index] = { ...updated[index], [e.target.name]: e.target.value };
    setProjects(updated);
  };

  const addProject = () => setProjects([...projects, { ...emptyProject }]);

  const removeProject = (index) =>
    setProjects(projects.filter((_, i) => i !== index));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("bio", form.bio);
    data.append("experience", form.experience);
    data.append("location", form.location);
    data.append("expertise", form.expertise);
    if (form.hourlyRate) data.append("hourlyRate", form.hourlyRate);

    const skills = form.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    data.append("skills", JSON.stringify(skills));

    const filledProjects = projects.filter((p) => p.title.trim());
    data.append("projects", JSON.stringify(filledProjects));

    if (profilePic) data.append("profilePic", profilePic);
    if (resume) data.append("resume", resume);

    console.log(profilePic, resume, [...data]);
    const response = await api.post("/freelancer/active", data);
    if (response.data.success) {
      setForm({
        bio: "",
        skills: "",
        hourlyRate: "",
        experience: "",
        location: "",
        expertise: "",
      });
      setProfilePic(null);
      setProjects([]);
      setResume(null);
      alert("Freelancer Profile Created");
    }
    console.log(response);
    navigate("/find-work");
  };

  return (
    <main className={styles.wrap}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div>
          <h1>Become a Freelancer</h1>
          <p className={styles.sub}>Tell clients about your skills and work.</p>
        </div>

        <div className={styles.field}>
          <label htmlFor="bio">Bio</label>
          <textarea
            id="bio"
            name="bio"
            rows={4}
            placeholder="Write a short introduction about yourself"
            value={form.bio}
            onChange={handleChange}
            required
          />
        </div>

        <Field
          label="Skills (separate with commas)"
          name="skills"
          placeholder="React, Node.js, MongoDB"
          value={form.skills}
          onChange={handleChange}
          required
        />

        <div className={styles.row}>
          <Field
            label="Expertise"
            name="expertise"
            placeholder="Full Stack Developer"
            value={form.expertise}
            onChange={handleChange}
          />
          <Field
            label="Hourly rate"
            name="hourlyRate"
            type="number"
            min={0}
            placeholder="20"
            value={form.hourlyRate}
            onChange={handleChange}
          />
        </div>

        <div className={styles.row}>
          <Field
            label="Experience"
            name="experience"
            placeholder="2 years"
            value={form.experience}
            onChange={handleChange}
          />
          <Field
            label="Location"
            name="location"
            placeholder="Lucknow, India"
            value={form.location}
            onChange={handleChange}
          />
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="profilePic">Profile picture</label>
            <input
              name="profilepic"
              id="profilePic"
              type="file"
              accept="image/*"
              onChange={(e) => setProfilePic(e.target.files[0])}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="resume">Resume (PDF)</label>
            <input
              name="resume"
              id="resume"
              type="file"
              accept=".pdf"
              onChange={(e) => setResume(e.target.files[0])}
            />
          </div>
        </div>

        <h2 className={styles.heading}>Projects</h2>

        {projects.map((project, index) => (
          <div key={index} className={styles.project}>
            <Field
              label="Title"
              name="title"
              placeholder="Project name"
              value={project.title}
              onChange={(e) => handleProjectChange(index, e)}
            />
            <Field
              label="Details"
              name="details"
              placeholder="What did you build?"
              value={project.details}
              onChange={(e) => handleProjectChange(index, e)}
            />
            <Field
              label="Link"
              name="link"
              type="url"
              placeholder="https://github.com/..."
              value={project.link}
              onChange={(e) => handleProjectChange(index, e)}
            />
            {projects.length > 1 && (
              <button
                type="button"
                className={styles.remove}
                onClick={() => removeProject(index)}
              >
                Remove project
              </button>
            )}
          </div>
        ))}

        <button type="button" className={styles.add} onClick={addProject}>
          + Add another project
        </button>

        <button type="submit" className={styles.submit}>
          Become a Freelancer
        </button>
      </form>
    </main>
  );
};

export default BecomeFreelancer;
