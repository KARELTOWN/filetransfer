import { validationResult } from "express-validator";
export default function validateError(req, res, next) {
  let errors = validationResult(req);
  if (errors.isEmpty()) {
    next();
  } else {
    return res
      .status(422)
      .json({ errors: errors.array(), message: "Erreur de validation" });
  }
}
