import { X } from "lucide-react";
import styles from "./AddProjectModel.module.css";
import { useState } from "react";
import api from "../api/api";

const categories = [
  "Web Development",
  "UI/UX Design",
  "Mobile Development",
  "Content Writing",
];
const AddProjectModel = ({ setIsModelOpen }) => {
  const [project, setProject] = useState({
    title: "",
    description: "",
    budget: "",
    category: "",
    requiredSkills: [],
    deadline: "",
    requiredSkillsCurrent: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProject({ ...project, [name]: value });
  };
  const handelAddSkill = () => {
    const skill = project.requiredSkillsCurrent;
    if (!skill) return;
    setProject({
      ...project,
      requiredSkills: [...project.requiredSkills, skill],
      requiredSkillsCurrent: "",
    });
  };
  const removeSkill = (index) => {
    setProject({
      ...project,
      requiredSkills: project.requiredSkills.filter((_, curr) => curr != index),
    });
  };
  const handleModelClose = () => {
    setIsModelOpen(false);
  };
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const response = await api.post("/projects", project);
      if (response.ok) {
        alert("Project Added SuccessFully");
        setProject({
          title: "",
          description: "",
          budget: "",
          category: "",
          requiredSkills: [],
          deadline: "",
          requiredSkillsCurrent: "",
        });
        setIsModelOpen(false);
      }
    } catch (err) {
      console.log(err);
      alert("Some Error Occured");
    }
  };
  const handleKeyPress = (e) => {
    if (e.key == "Enter") {
      e.preventDefault();
      if (e.target.name == "requiredSkillsCurrent") {
        handelAddSkill();
      }
    }
  };
  return (
    <div
      className={styles.overlay}
      onClick={handleModelClose}
      onSubmit={handleSubmit}
    >
      <form
        action=""
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        {/* Form Header */}
        <div className={styles.formHeader}>
          <h1>Add Project</h1>
          <X onClick={handleModelClose} className={styles.crossButton} />
        </div>

        {/* Form Body */}

        <div className={styles.modelBody}>
          <div className={`${styles.modelRow} ${styles.rowSpan2}`}>
            <label htmlFor="title">Title</label>
            <input
              type="text"
              placeholder="E.g. An E-commerce Website"
              id="title"
              name="title"
              value={project.title}
              onChange={handleChange}
              onKeyDown={handleKeyPress}
            />
          </div>

          <div className={`${styles.modelRow} ${styles.rowSpan2}`}>
            <label htmlFor="description">Description</label>
            <textarea
              name="description"
              value={project.description}
              id="description"
              placeholder="Enter details about your project..."
              onChange={handleChange}
              onKeyDown={handleKeyPress}
            ></textarea>
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="budget">Budget</label>
            <input
              type="Number"
              placeholder="E.g ₹10000"
              id="budget"
              name="budget"
              onChange={handleChange}
              onKeyDown={handleKeyPress}
              value={project.budget}
            />
          </div>

          <div className={styles.modelRow}>
            <label htmlFor="category">Category</label>
            <select
              name="category"
              id="category"
              value={project.category}
              onChange={handleChange}
              onKeyDown={handleKeyPress}
            >
              <option value="" hidden>
                Select Category
              </option>
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className={`${styles.modelRow} ${styles.rowSpan2}`}>
            <label htmlFor="requiredSkills">Required Skills</label>

            <input
              type="text"
              id="requiredSkills"
              name="requiredSkillsCurrent"
              onKeyDown={handleKeyPress}
              onChange={handleChange}
              value={project.requiredSkillsCurrent}
              placeholder="Press Enter To add"
            />
            <div className={styles.requiredSkillsContainer}>
              {project.requiredSkills.map((skill, index) => (
                <div key={index}>
                  <span>{skill}</span>
                  <X
                    className={styles.removeSkill}
                    onClick={() => removeSkill(index)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className={`${styles.modelRow} ${styles.rowSpan2}`}>
            <label htmlFor="deadline">Deadline</label>
            <input
              type="date"
              id="deadline"
              name="deadline"
              value={project.deadline}
              onChange={handleChange}
              onKeyDown={handleKeyPress}
            />
          </div>
        </div>
        <button className={styles.saveProject} type="submit">
          Save Project
        </button>
      </form>
    </div>
  );
};

export default AddProjectModel;
