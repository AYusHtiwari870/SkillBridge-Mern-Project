import { X } from "lucide-react";
import styles from "./ApplyProjectModel.module.css";
import { useState } from "react";
import api from "../api/api";
const ApplyProjectModel = ({ projectId, setIsModelOpen }) => {
  const handleModelClose = () => {
    setIsModelOpen(false);
  };
  const [applyProjectData, setApplyProjectData] = useState({
    bidAmount: "",
    completeDays: "",
    proposalText: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setApplyProjectData({ ...applyProjectData, [name]: value });
  };
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const response = await api.post("/projects/apply", {
        projectId,
        ...applyProjectData,
      });
      if (response.data?.success) {
        alert("Project Applied Successfully");
        setApplyProjectData({
          bidAmount: "",
          completeDays: "",
          proposalText: "",
        });
        setIsModelOpen(false);
      }
    } catch (err) {
      console.log(err);
    }
  };
  const handleKeyPress = (e) => {
    if (e.key == "Enter") {
      e.preventDefault();
    }
  };
  return (
    <div className={styles.overlay}>
      <form
        action=""
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className={styles.formHeader}>
          <h1>Apply For Project</h1>
          <X onClick={handleModelClose} className={styles.crossButton} />
        </div>
        <div className={styles.modelBody}>
          <div className={styles.modelRow}>
            <label htmlFor="bidAmount">Bid Amount</label>
            <input
              type="number"
              id="bidAmount"
              name="bidAmount"
              placeholder="E.g. 50000"
              value={applyProjectData.bidAmount}
              onKeyDown={handleKeyPress}
              onChange={handleChange}
            />
          </div>
          <div className={styles.modelRow}>
            <label htmlFor="completeDays">Completed Days</label>
            <input
              type="number"
              id="completeDays"
              name="completeDays"
              placeholder="E.g. 5"
              value={applyProjectData.completeDays}
              onKeyDown={handleKeyPress}
              onChange={handleChange}
            />
          </div>
          <div className={styles.modelRow}>
            <label htmlFor="proposalText">Proposal Text</label>
            <textarea
              name="proposalText"
              id="proposalText"
              placeholder="Enter why you are most suitable for this project"
              value={applyProjectData.proposalText}
              onChange={handleChange}
            ></textarea>
          </div>
        </div>
        <button className={styles.saveProject} type="submit">
          Apply
        </button>
      </form>
    </div>
  );
};

export default ApplyProjectModel;
