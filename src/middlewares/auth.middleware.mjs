import { validationResult } from "express-validator";
import { verifyToken } from "../utils/jwt.mjs";

const authGuard = (req, res, next) => {
  const authHeader = req.headers.authorization || "";

  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      status: "fail",
      message: "Unauthorized: token tidak ditemukan",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyToken(token);

    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      status: "fail",
      message: "Unauthorized: token tidak valid atau sudah expired",
    });
  }
};

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: "fail",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  next();
};

export { authGuard, handleValidation };
