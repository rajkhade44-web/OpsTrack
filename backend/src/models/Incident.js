import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Incident title is required"],
      trim: true,
    },

    description: {
      type: String,
      required: [true, "Incident description is required"],
      trim: true,
    },

    status: {
      type: String,
      enum: ["OPEN", "IN_PROGRESS", "RESOLVED"],
      default: "OPEN",
    },

    severity: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
      default: "MEDIUM",
    },

    category: {
      type: String,
      required: [true, "Incident category is required"],
      trim: true,
    },

    assignedTo: {
      type: String,
      trim: true,
      default: "Unassigned",
    },

    environment: {
      type: String,
      trim: true,
      default: "Production",
    },
  },
  {
    timestamps: true,
  },
);

// Indexes for commonly filtered fields
incidentSchema.index({ status: 1 });
incidentSchema.index({ severity: 1 });
incidentSchema.index({ category: 1 });
incidentSchema.index({ createdAt: -1 });

const Incident = mongoose.model("Incident", incidentSchema);

export default Incident;
