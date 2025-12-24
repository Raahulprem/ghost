import { ContextController } from "controllers/context.controller";
import { Router } from "express";

const router = Router();
const contextController = new ContextController();

/**
 * @swagger
 * /api/context/create:
 *   post:
 *     summary: Create a new context for a campaign
 *     description: Creates a new context entry for a specific campaign.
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
 *                 description: ID of the campaign the context belongs to
 *                 example: 123e4567-e89b-12d3-a456-426614174000
 *               context:
 *                 type: string
 *                 description: Context message
 *                 example: "This is the context for the campaign."
 *               mailStage:
 *                 type: string
 *                 enum: [INITIAL, FOLLOW_UP, CLOSURE]
 *                 description: The mail stage for this context
 *                 example: INITIAL
 *     responses:
 *       201:
 *         description: Context created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Context created successfully
 *                 context:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                       example: 123e4567-e89b-12d3-a456-426614174000
 *                     campaignId:
 *                       type: string
 *                       format: uuid
 *                       example: 123e4567-e89b-12d3-a456-426614174000
 *                     context:
 *                       type: string
 *                       example: "This is the context for the campaign."
 *                     mailStage:
 *                       type: string
 *                       example: INITIAL
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: 2024-10-17T15:04:14.203Z
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: 2024-10-17T15:04:14.205Z
 *       400:
 *         description: Bad request, invalid or missing data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Bad request, invalid or missing data
 *       500:
 *         description: Error creating context
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error creating context
 *                 error:
 *                   type: string
 */

router.post("/create", contextController.createContext.bind(contextController));

/**
 * @swagger
 * /api/context/{campaignId}:
 *   get:
 *     summary: Get all contexts for a campaign
 *     description: Retrieves all contexts associated with a given campaign ID.
 *     parameters:
 *       - in: path
 *         name: campaignId
 *         schema:
 *           type: string
 *           format: uuid
 *         required: true
 *         description: ID of the campaign to retrieve contexts for
 *         example: 123e4567-e89b-12d3-a456-426614174000
 *     responses:
 *       200:
 *         description: Contexts fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Contexts fetched successfully
 *                 contexts:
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
 *                       context:
 *                         type: string
 *                         example: "This is the context for the campaign."
 *                       mailStage:
 *                         type: string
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
 *         description: Bad request, campaignId is missing or invalid
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: campaignId is required
 *       500:
 *         description: Error fetching contexts
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error fetching contexts
 *                 error:
 *                   type: string
 */

router.get(
  "/:campaignId",
  contextController.getContextsByCampaignId.bind(contextController)
);

export default router;
