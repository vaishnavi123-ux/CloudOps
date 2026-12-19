const express = require("express");
const { body, param, query, validationResult } = require("express-validator");

const {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident,
  getStats
} = require("../controllers/incidentController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg
      }))
    });
  }

  next();
};

const incidentRules = (optional = false) => [
  (optional ? body("title").optional() : body("title"))
    .isString().bail().trim().isLength({ min: 3, max: 150 }),

  (optional ? body("description").optional() : body("description"))
    .isString().bail().trim().isLength({ min: 5, max: 2000 }),

  (optional ? body("service").optional() : body("service"))
    .isString().bail().trim().isLength({ min: 2, max: 100 }),

  body("severity")
    .optional()
    .isIn(["Low", "Medium", "High", "Critical"]),

  body("status")
    .optional()
    .isIn(["Open", "In Progress", "Resolved"])
];

const validateId = param("id")
  .isMongoId()
  .withMessage("Invalid incident ID");

router.get("/stats", getStats);

router.post("/", incidentRules(), validate, createIncident);

router.get(
  "/",
  [
    query("status").optional().isIn(["Open", "In Progress", "Resolved"]),
    query("severity").optional().isIn(["Low", "Medium", "High", "Critical"]),
    query("search").optional().isString().isLength({ max: 100 })
  ],
  validate,
  getIncidents
);

router.get("/:id", validateId, validate, getIncidentById);

router.put(
  "/:id",
  validateId,
  incidentRules(true),
  validate,
  updateIncident
);

router.delete("/:id", validateId, validate, deleteIncident);

module.exports = router;