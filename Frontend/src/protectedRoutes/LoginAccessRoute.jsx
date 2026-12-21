import { useUser } from "../context/UserContext";
import { Navigate } from "react-router-dom";
const LoginAccessRoute = ({ children }) => {
  const { user } = useUser();
  if (!user) {
    return children;
  }
  return <Navigate to="/" />;
};

export default LoginAccessRoute;
