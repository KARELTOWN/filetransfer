import jwt from "jsonwebtoken";

const downloadMiddleware = (req, res, next) => {
  try {
    let download_token = req.body.downloadToken;

    if (download_token) {
      jwt.verify(download_token, process.env.authKey, async (err, decoded) => {
        if (err) {
          console.log(decoded)
          return res
            .status(403)
            .json({ message: "Download token expiré" });
        }
        if (decoded.id !== req.body.transfer_id) {
          return res
            .status(403)
            .json({ message: "Accès non autorisé" });
        }
      });
      next()
    } else {
      return res
        .status(403)
        .json({ message: "Données invalides" });
    }
  } catch (err) {
    next(err);
  }
};

export default downloadMiddleware;
