"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = require("dotenv");
const url_1 = require("url");
(0, dotenv_1.configDotenv)();
const route_js_1 = __importDefault(require("../routes/route.js"));
const __filename = (0, url_1.fileURLToPath)(import.meta.url);
const __dirname = path_1.default.dirname(__filename);
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "localhost";
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use("/api/", route_js_1.default);
app.listen(PORT, HOST, () => {
    console.log(`Serveur start on http://${HOST}:${PORT}`);
});
exports.default = app;
//# sourceMappingURL=index.js.map