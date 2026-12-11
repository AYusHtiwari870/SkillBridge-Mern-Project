import projectModel from "../models/Project.js";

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
  const clientProjects = projectModel.find({ client: userId });
  return res.send({
    success: true,
    message: "success",
    data: clientProjects,
  });
};
const getAllProjects = async (req, res) => {
  const allprojects = await projectModel.find();
  return res.send({
    success: true,
    message: "success",
    data: allprojects,
  });
};

export {
  createProject,
  updateProject,
  deleteProject,
  getClientProjects,
  getAllProjects,
};
