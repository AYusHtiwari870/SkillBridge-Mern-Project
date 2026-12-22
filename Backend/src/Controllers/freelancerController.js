import FreelancerModel from "../models/Freelancer.js";
import userModel from "../models/User.js";
import proposalModel from "../models/Proposal.js";
import refreshToken from "../utils/refreshToken.js";

const activeFreelancer = async (req, res) => {
  const { bio, skills, hourlyRate, experience, projects, location, expertise } =
    req.body;
  const { userId } = req.user;
  const { profilePic, resume } = req.files;
  console.log(profilePic, req.files);
  const newFreelancer = new FreelancerModel({
    user: userId,
    bio,
    skills: JSON.parse(skills),
    hourlyRate,
    experience,
    projects: JSON.parse(projects),
    profilePic: profilePic[0].filename,
    resume: resume[0].filename,
    location,
    expertise,
  });

  const newFreelancerData = await newFreelancer.save();

  const newUserData = await userModel.findByIdAndUpdate(
    userId,
    { role: "freelancer" },
    { returnDocument: "after" },
  );

  const userPayload = {
    name: newUserData.name,
    email: newUserData.email,
    userId: newUserData._id,
    role: newUserData.role,
  };

  refreshToken(userPayload, res);

  return res.send({
    success: true,
    message: "Freelancer Account Created Successfully",
    data: newFreelancerData,
  });
};

const getFreelancerProfile = async (req, res) => {
  const freelancerId = req.params.id;
  const freelancerData =
    await FreelancerModel.findById(freelancerId).populate("user");
  return res.send({ success: true, message: "Success", data: freelancerData });
};

const getAllFreelancer = async (req, res) => {
  const allFreelancer = await FreelancerModel.find().populate("user");
  return res.send({ success: true, message: "success", data: allFreelancer });
};

const getMyApplication = async (req, res) => {
  const freelancerId = req.user.freelancer._id;
  const allApplication = await proposalModel
    .find({ freelancer: freelancerId })
    .populate({
      path: "project",
      populate: { path: "client" },
    });

  return res.send({ success: true, message: "Success", data: allApplication });
};

export {
  activeFreelancer,
  getFreelancerProfile,
  getAllFreelancer,
  getMyApplication,
};
