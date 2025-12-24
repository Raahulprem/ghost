import { CampaignController } from "../controllers/campaign.controller"; // Adjust the path as needed
import { Router } from "express";

const router = Router();
const campaignController = new CampaignController();

/**
 * @swagger
 * /api/campaign/create:
 *   post:
 *     summary: Create a new campaign
 *     description: Creates a new campaign with the specified details.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               orgId:
 *                 type: string
 *                 format: uuid
 *                 description: The ID of the organization creating the campaign
 *                 example: "123e4567-e89b-12d3-a456-426614174000"
 *               name:
 *                 type: string
 *                 description: The name of the campaign
 *                 example: "Marketing Campaign"
 *               companyName:
 *                 type: string
 *                 description: The company associated with the campaign
 *                 example: "Acme Inc."
 *               dailyNoOfSchedules:
 *                 type: integer
 *                 description: Number of daily schedules for the campaign
 *                 example: 5
 *               mailsPerSchedule:
 *                 type: integer
 *                 description: Number of emails to be sent per schedule
 *                 example: 100
 *               gapBetweenSchedule:
 *                 type: integer
 *                 description: Time gap between schedules (in hours)
 *                 example: 2
 *               startDate:
 *                 type: string
 *                 format: date-time
 *                 description: The start date of the campaign
 *                 example: "2024-10-17T00:00:00.000Z"
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 description: The end date of the campaign
 *                 example: "2024-12-31T23:59:59.000Z"
 *               status:
 *                 type: string
 *                 enum: [PENDING, ACTIVE, COMPLETED, CANCELED]
 *                 description: The status of the campaign
 *                 example: ACTIVE
 *     responses:
 *       201:
 *         description: Campaign created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Campaign created successfully
 *                 campaign:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                       example: "123e4567-e89b-12d3-a456-426614174000"
 *                     orgId:
 *                       type: string
 *                       format: uuid
 *                       example: "123e4567-e89b-12d3-a456-426614174000"
 *                     name:
 *                       type: string
 *                       example: "Marketing Campaign"
 *                     companyName:
 *                       type: string
 *                       example: "Acme Inc."
 *                     followUpFrequency:
 *                       type: string
 *                       example: "WEEKLY"
 *                     noOfRounds:
 *                       type: integer
 *                       example: 5
 *                     dailyNoOfSchedules:
 *                       type: integer
 *                       example: 5
 *                     mailsPerSchedule:
 *                       type: integer
 *                       example: 100
 *                     gapBetweenSchedule:
 *                       type: integer
 *                       example: 2
 *                     startDate:
 *                       type: string
 *                       format: date-time
 *                       example: "2024-10-17T00:00:00.000Z"
 *                     endDate:
 *                       type: string
 *                       format: date-time
 *                       example: "2024-12-31T23:59:59.000Z"
 *                     status:
 *                       type: string
 *                       example: ACTIVE
 *       400:
 *         description: Bad request, invalid or missing parameters
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid request data
 *       500:
 *         description: Error creating campaign
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error creating campaign
 *                 error:
 *                   type: string
 */

router.post(
  "/create",
  campaignController.createCampaign.bind(campaignController)
);

/**
 * @swagger
 * /api/campaign/list:
 *   get:
 *     summary: Retrieve all campaigns
 *     description: Fetches a list of all campaigns.
 *     responses:
 *       200:
 *         description: Campaigns retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Campaigns retrieved successfully"
 *                 campaigns:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                         example: "123e4567-e89b-12d3-a456-426614174000"
 *                       orgId:
 *                         type: string
 *                         format: uuid
 *                         example: "123e4567-e89b-12d3-a456-426614174000"
 *                       name:
 *                         type: string
 *                         example: "Marketing Campaign"
 *                       companyName:
 *                         type: string
 *                         example: "Acme Inc."
 *                       dailyNoOfSchedules:
 *                         type: integer
 *                         example: 5
 *                       mailsPerSchedule:
 *                         type: integer
 *                         example: 100
 *                       gapBetweenSchedule:
 *                         type: integer
 *                         example: 2
 *                       startDate:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-10-17T00:00:00.000Z"
 *                       endDate:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-12-31T23:59:59.000Z"
 *                       status:
 *                         type: string
 *                         example: "ACTIVE"
 *       500:
 *         description: Error fetching campaigns
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Error fetching campaigns"
 *                 error:
 *                   type: string
 */

router.get(
  "/list",
  campaignController.findAllCampaigns.bind(campaignController)
);

router.get("/:id", campaignController.getCampaignById.bind(campaignController));

export default router;
