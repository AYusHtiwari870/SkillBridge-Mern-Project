import { useParams } from "react-router-dom";
import styles from "./FreelancerProfile.module.css";


const FreelancerProfile = () => {
    const {id}=useParams();
  return (
    <div><h1>Freelancer Profile Id: {id}</h1>
    </div>
  )
}

export default FreelancerProfile