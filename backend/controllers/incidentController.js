const Incident = require("../models/Incident");

// Create incident
exports.createIncident = async (req, res, next) => {
  try {
    const { title, description, service, severity, status } = req.body;

    const incident = await Incident.create({
      title,
      description,
      service,
      severity,
      status,
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Incident created successfully",
      incident
    });
  } catch (error) {
    next(error);
  }
};

// Get all incidents
exports.getIncidents = async (req, res, next) => {
  try {
    const { status, severity, search } = req.query;

    const filter = { createdBy: req.user._id };

    if (status) filter.status = status;
    if (severity) filter.severity = severity;

    if (typeof search === "string" && search.trim()) {
      const safeSearch = search
        .slice(0, 100)
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { service: { $regex: safeSearch, $options: "i" } }
      ];
    }

    const incidents = await Incident.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: incidents.length,
      incidents
    });
  } catch (error) {
    next(error);
  }
};

// Get single incident
exports.getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findOne({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      incident
    });
  } catch (error) {
    next(error);
  }
};

// Update incident
exports.updateIncident = async (req, res, next) => {
  try {
    const allowedFields = [
      "title",
      "description",
      "service",
      "severity",
      "status"
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const incident = await Incident.findOneAndUpdate(
      {
        _id: req.params.id,
        createdBy: req.user._id
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Incident updated successfully",
      incident
    });
  } catch (error) {
    next(error);
  }
};

// Delete incident
exports.deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id
    });

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Incident deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

// Dashboard statistics
exports.getStats = async (req, res, next) => {
  try {
    const filter = { createdBy: req.user._id };

    const [total, open, inProgress, resolved, critical] =
      await Promise.all([
        Incident.countDocuments(filter),
        Incident.countDocuments({ ...filter, status: "Open" }),
        Incident.countDocuments({ ...filter, status: "In Progress" }),
        Incident.countDocuments({ ...filter, status: "Resolved" }),
        Incident.countDocuments({ ...filter, severity: "Critical" })
      ]);

    res.status(200).json({
      success: true,
      stats: {
        total,
        open,
        inProgress,
        resolved,
        critical
      }
    });
  } catch (error) {
    next(error);
  }
};