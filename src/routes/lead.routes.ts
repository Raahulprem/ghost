import { LeadController } from "controllers/lead.controller";
import { Router } from "express";

const router = Router();
const leadController = new LeadController();

/**
 * @swagger
 * /api/lead/create:
 *   post:
 *     summary: Create new leads
 *     description: Creates new leads for a specific campaign with provided details. Accepts an array of lead objects for bulk creation.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               campaignId:
 *                 type: string
 *                 format: uuid
 *                 description: The campaign ID the leads are associated with
 *                 example: 123e4567-e89b-12d3-a456-426614174000
 *               leadList:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     email:
 *                       type: string
 *                       format: email
 *                       description: The email of the lead
 *                       example: lead@example.com
 *                     name:
 *                       type: string
 *                       description: The name of the lead
 *                       example: John Doe
 *                     mailStage:
 *                       type: string
 *                       enum: [INITIAL, FOLLOW_UP, COMPLETED]
 *                       description: The current stage of the lead in the campaign's mailing process
 *                       example: INITIAL
 *                     meta:
 *                       type: object
 *                       additionalProperties: true
 *                       description: Optional metadata related to the lead
 *                       example: { "source": "website", "referral": "ad campaign" }
 *     responses:
 *       201:
 *         description: Leads created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Leads created successfully
 *                 leads:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                         example: 123e4567-e89b-12d3-a456-426614174000
 *                       campaignId:
 *                         type: string
 *                         format: uuid
 *                         example: 123e4567-e89b-12d3-a456-426614174000
 *                       email:
 *                         type: string
 *                         format: email
 *                         example: lead@example.com
 *                       name:
 *                         type: string
 *                         example: John Doe
 *                       mailStage:
 *                         type: string
 *                         enum: [INITIAL, FOLLOW_UP, COMPLETED]
 *                         example: INITIAL
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2024-10-17T15:04:14.203Z
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2024-10-17T15:04:14.205Z
 *       400:
 *         description: Invalid request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid request body
 *       500:
 *         description: Error creating leads
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error creating leads
 *                 error:
 *                   type: string
 */

router.post("/create", leadController.createLead.bind(leadController));

/**
 * @swagger
 * /api/lead/{campaignId}:
 *   get:
 *     summary: Get leads by campaign ID
 *     description: Fetches all leads associated with a specific campaign.
 *     parameters:
 *       - in: path
 *         name: campaignId
 *         schema:
 *           type: string
 *           format: uuid
 *         required: true
 *         description: The campaign ID to fetch leads for
 *         example: 123e4567-e89b-12d3-a456-426614174000
 *     responses:
 *       200:
 *         description: Leads fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     format: uuid
 *                     example: 123e4567-e89b-12d3-a456-426614174000
 *                   campaignId:
 *                     type: string
 *                     format: uuid
 *                     example: 123e4567-e89b-12d3-a456-426614174000
 *                   email:
 *                     type: string
 *                     format: email
 *                     example: lead@example.com
 *                   name:
 *                     type: string
 *                     example: John Doe
 *                   mailStage:
 *                     type: string
 *                     enum: [INITIAL, FOLLOW_UP, COMPLETED]
 *                     example: INITIAL
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     example: 2024-10-17T15:04:14.203Z
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *                     example: 2024-10-17T15:04:14.205Z
 *       400:
 *         description: Invalid campaign ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid campaign ID
 *       500:
 *         description: Error fetching leads
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error fetching leads
 *                 error:
 *                   type: string
 */
router.get(
  "/:campaignId",
  leadController.getLeadsByCampaignId.bind(leadController)
);

router.get(
  "/filtered/:campaignId",
  leadController.getLeadsByCampaignAndStatus.bind(leadController)
);

export default router;
