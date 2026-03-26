const Project = require('../models/Project');
const User = require('../models/User');

// Create a new project
exports.createProject = async (req, res) => {
  try {
    const { title, description, price, clientId } = req.body;
    
    // In a real app with auth, clientId would likely come from req.user.id
    const newProject = new Project({
      title,
      description,
      price,
      clientId,
      status: 'open'
    });

    const savedProject = await newProject.save();
    res.status(201).json(savedProject);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create project', details: err.message });
  }
};

// Mark project as complete
exports.completeProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    if (project.status === 'completed') {
      return res.status(400).json({ error: 'Project is already completed' });
    }

    if (!project.freelancerId) {
      return res.status(400).json({ error: 'Cannot complete a project without an assigned freelancer' });
    }

    // Update Project Status
    project.status = 'completed';
    await project.save();

    // Update Freelancer Stats
    const freelancer = await User.findById(project.freelancerId);
    if (freelancer) {
      freelancer.totalIncomeGenerated += project.price;
      freelancer.projectsCompletedCount += 1;
      await freelancer.save();
    }

    res.status(200).json({ message: 'Project completed successfully', project, freelancer });
  } catch (err) {
    res.status(500).json({ error: 'Failed to complete project', details: err.message });
  }
};

// Assign freelancer to project (optional helper, but logical)
exports.assignFreelancer = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { freelancerId } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    project.freelancerId = freelancerId;
    project.status = 'assigned';
    await project.save();

    // Add project to freelancer's projects array
    await User.findByIdAndUpdate(freelancerId, { $addToSet: { projects: projectId } });

    res.status(200).json(project);
  } catch (err) {
    res.status(500).json({ error: 'Failed to assign freelancer', details: err.message });
  }
}
