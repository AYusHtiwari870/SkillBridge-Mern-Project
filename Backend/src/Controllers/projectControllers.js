import projectModel from "../models/Project.js";
import proposalModel from "../models/Proposal.js";
import contractModel from "../models/Contract.js";

const createProject = async (req, res) => {
  const { title, description, budget, requiredSkills, deadline, category } =
    req.body;

  const { userId } = req.user;
  const newProject = new projectModel({
    client: userId,
    title,
    description,
    budget,
    requiredSkills,
    deadline,
    category,
  });

  const newProjectData = await newProject.save();
  return res.send({
    success: true,
    message: "Project Created Successfully",
    Data: newProjectData,
  });
};
const updateProject = async (req, res) => {
  const { title, description, budget, requiredSkills, deadline, projectId } =
    req.body;
  const updatedProjectData = await projectModel.findByIdAndupdate(projectId, {
    title,
    description,
    budget,
    requiredSkills,
    deadline,
  });
  return res.send({
    success: true,
    message: "Project Updated Successfully",
    Data: updatedProjectData,
  });
};
const deleteProject = async (req, res) => {
  const { projectId } = req.body;
  await projectModel.findbyIdandDelete(projectId);
  return res.send({
    success: true,
    message: "Project Update Successfully",
  });
};
const getClientProjects = async (req, res) => {
  const { userId } = req.user;
  const clientProjects = await projectModel.find({ client: userId }).lean();
  const data = [];
  for (let clientProject of clientProjects) {
    const projectId = clientProject._id;
    const allApplicants = await proposalModel
      .find({ project: projectId })
      .populate("freelancer")
      .lean();
    data.push({ ...clientProject, applicants: allApplicants });
  }
  return res.send({
    success: true,
    message: "success",
    data: data,
  });
};
const getAllProjects = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const allprojects = await projectModel
    .find({ status: "pending" })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalProjects = await projectModel.countDocuments({
    status: "pending",
  });
  const hasMoreData = totalProjects > page * limit;
  return res.send({
    success: true,
    message: "success",
    data: allprojects,
    pagination: { hasMoreData },
  });
};

const getProjectDetails = async (req, res) => {
  const { projectId } = req.params;
  const projectDetails = await projectModel
    .findById(projectId)
    .populate("client");
  return res.send({ success: true, message: "Success", data: projectDetails });
};

const applyProject = async (req, res) => {
  const { projectId, bidAmount, completeDays, proposalText } = req.body;
  const freelancerId = req.user.freelancer._id;
  const proposal = new proposalModel({
    project: projectId,
    freelancer: freelancerId,
    bidAmount,
    completeDays,
    proposalText,
  });
  const newProposal = await proposal.save();
  return res.send({
    success: true,
    message: "Project Applied SuccessFully",
    data: newProposal,
  });
};

const acceptProposal = async (req, res) => {
  const { proposalId, freelancerId } = req.body;
  const { userId } = req.user;
  const proposalData = await proposalModel.findById(proposalId);
  const projectId = proposalData.project;
  await projectModel.findByIdAndUpdate(projectId, { status: "in-progress" });

  const newContract = new contractModel({
    freelance: freelancerId,
    client: userId,
    proposal: proposalId,
    status: "active",
    aggredAmount: proposalData.bidAmount,
  });

  const newContractData = await newContract.save();
  proposalData.status = "accept";
  await proposalData.save();

  return res.send({
    success: true,
    message: "Contract Created Successfully",
    data: newContractData,
  });
};

const markProjectComplete = async (req, res) => {
  const { projectId } = req.body;
  const projectData = await projectModel.findById(projectId);
  const proposalData = await proposalModel.findOne({
    project: projectId,
    status: "accept",
  });
  const proposalId = proposalData._id;
  const contractData = await contractModel.findOne({ proposal: proposalId });
  contractData.status = "completed";
  projectData.status = "completed";
  await projectData.save();
  await contractData.save();
  return res.send({
    success: true,
    message: "Project Marked as Completed SuccessFully",
  });
};

export {
  createProject,
  updateProject,
  deleteProject,
  getClientProjects,
  getAllProjects,
  getProjectDetails,
  applyProject,
  acceptProposal,
  markProjectComplete,
};
