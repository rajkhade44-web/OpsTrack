import mongoose from "mongoose";
import Incident from "../models/Incident.js";

// 1. Create a new incident
export const createIncident = async (req, res, next) => {
  try {
    const incident = await Incident.create(req.body);

    res.status(201).json({
      success: true,
      message: "Incident created successfully",
      data: incident,
    });
  } catch (error) {
    next(error);
  }
};

// 2. Get all incidents with search, filtering and pagination
export const getAllIncidents = async (req, res, next) => {
  try {
    const {
      status,
      severity,
      category,
      environment,
      assignedTo,
      search,
      page = 1,
      limit = 10,
      sortBy = "createdAt",
      order = "desc",
    } = req.query;

    const filter = {};

    if (status) filter.status = status.toUpperCase();
    if (severity) filter.severity = severity.toUpperCase();
    if (category) filter.category = category;
    if (environment) filter.environment = environment;
    if (assignedTo) filter.assignedTo = assignedTo;

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { title: { $regex: escapedSearch, $options: "i" } },
        { description: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const pageNumber = Math.max(1, parseInt(page, 10) || 1);
    const pageSize = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));

    const allowedSortFields = [
      "createdAt",
      "updatedAt",
      "title",
      "severity",
      "status",
    ];

    const sortField = allowedSortFields.includes(sortBy) ? sortBy : "createdAt";

    const sortOrder = order.toLowerCase() === "asc" ? 1 : -1;

    const skip = (pageNumber - 1) * pageSize;

    const [incidents, total] = await Promise.all([
      Incident.find(filter)
        .sort({ [sortField]: sortOrder })
        .skip(skip)
        .limit(pageSize),

      Incident.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: "Incidents fetched successfully",
      data: incidents,
      pagination: {
        total,
        page: pageNumber,
        limit: pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    });
  } catch (error) {
    next(error);
  }
};

// 3. Get incident by ID
export const getIncidentById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid incident ID",
      });
    }

    const incident = await Incident.findById(id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found",
      });
    }

    res.status(200).json({
      success: true,
      data: incident,
    });
  } catch (error) {
    next(error);
  }
};

// 4. Update incident
export const updateIncident = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid incident ID",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "status",
      "severity",
      "category",
      "assignedTo",
      "environment",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const incident = await Incident.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Incident updated successfully",
      data: incident,
    });
  } catch (error) {
    next(error);
  }
};

// 5. Delete incident
export const deleteIncident = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid incident ID",
      });
    }

    const incident = await Incident.findByIdAndDelete(id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: "Incident not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Incident deleted successfully",
      data: incident,
    });
  } catch (error) {
    next(error);
  }
};

// 6. Get dashboard statistics
export const getIncidentStats = async (req, res, next) => {
  try {
    const [total, statusStats, severityStats] = await Promise.all([
      Incident.countDocuments(),

      Incident.aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ]),

      Incident.aggregate([
        {
          $group: {
            _id: "$severity",
            count: { $sum: 1 },
          },
        },
      ]),
    ]);

    const byStatus = {
      OPEN: 0,
      IN_PROGRESS: 0,
      RESOLVED: 0,
    };

    const bySeverity = {
      LOW: 0,
      MEDIUM: 0,
      HIGH: 0,
      CRITICAL: 0,
    };

    statusStats.forEach((item) => {
      byStatus[item._id] = item.count;
    });

    severityStats.forEach((item) => {
      bySeverity[item._id] = item.count;
    });

    res.status(200).json({
      success: true,
      message: "Dashboard statistics fetched successfully",
      data: {
        total,
        byStatus,
        bySeverity,
      },
    });
  } catch (error) {
    next(error);
  }
};
