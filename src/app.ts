import express from "express";
import cors from "cors";
import swaggerJsDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import userRoutes from "./routes/user.routes";
import OrganizationRoute from "./routes/organization.routes";
import MailBoxRoute from "./routes/mailBox.routes";
import CampaignRoute from "./routes/campaign.routes";
import ContextRoute from "./routes/context.routes";
import LeadRoute from "./routes/lead.routes";
import CoreRoute from "./routes/core.routes";
import runDBSync from "../config/database";

const app = express();
const PORT = process.env.PORT || 4040;
app.use(cors());

// Swagger configuration
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "My API",
      version: "1.0.0",
      description: "API Documentation for My Express App",
      contact: {
        name: "Support",
      },
      servers: [
        {
          url: `http://localhost:${PORT}`,
        },
      ],
    },
  },
  apis: ["./src/routes/*.ts"],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Middlewares
app.use(express.json());

//User Route
app.use("/api", userRoutes);

//Organization Route
app.use("/api/organization", OrganizationRoute);

//MailBoxes
app.use("/api/mailboxes", MailBoxRoute);

//Campaign
app.use("/api/campaign", CampaignRoute);

//Context
app.use("/api/context", ContextRoute);

//Lead Route
app.use("/api/lead", LeadRoute);
//Core
app.use("/api/core", CoreRoute);

// Health check endpoint - returns "Hello World"
/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check endpoint
 *     description: Returns a simple "Hello World" response
 *     responses:
 *       200:
 *         description: A successful response
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: Hello World
 */
app.get("/health", (req, res) => {
  res.status(200).send("Hello World");
});

// Sync Database - run only when you need to re-initialize DB
runDBSync();

app.listen(PORT, () => {
  const currentDateTime = new Date(Date.now()).toLocaleString(undefined, {
    timeZone: "Asia/Kolkata",
  });

  console.log(
    `Server is running on port ${PORT} started at ${currentDateTime}`
  );
});
