import freelancerModel from "../models/Freelancer.js"
const roleCheckMiddleWare = (checkRole) => {
  return async (req, res, next) => {
    const { role,userId } = req.user;
    if (role != checkRole) {
      return res.status(400).send({
        success: false,
        message: "unauthorized",
      });
    }
    if(role=="freelancer"){
     const freelancerData= await freelancerModel.findOne({user:userId});
     req.user.freelancer=freelancerData;
    }
    next();
  };
};
export default roleCheckMiddleWare;
