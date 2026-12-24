import express from "express";

import {
  createIncident,
  getAllIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident,
  getIncidentStats,
} from "../controllers/incidentController.js";

import { validateIncident } from "../middleware/validateIncident.js";

const router = express.Router();

// Create incident
router.post("/", validateIncident("create"), createIncident);

// Dashboard statistics
router.get("/stats", getIncidentStats);

// Get all incidents
router.get("/", getAllIncidents);

// Get incident by ID
router.get("/:id", getIncidentById);

// Update incident
router.put("/:id", validateIncident("update"), updateIncident);

// Delete incident
router.delete("/:id", deleteIncident);

export default router;
