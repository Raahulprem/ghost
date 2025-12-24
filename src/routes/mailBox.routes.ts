import { MailBoxController } from "controllers/mailBox.controller";
import { Router } from "express";

const router = Router();
const mailBoxController = new MailBoxController();

/**
 * @swagger
 * /api/mailboxes/create:
 *   post:
 *     summary: Create multiple mailboxes
 *     description: Creates a list of mailboxes for an organization.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               properties:
 *                 orgId:
 *                   type: string
 *                   description: Organization ID
 *                   format: uuid
 *                   example: 123e4567-e89b-12d3-a456-426614174000
 *                 email:
 *                   type: string
 *                   description: Email for the mailbox
 *                   example: example@mail.com
 *                 name:
 *                   type: string
 *                   description: Name for the mailbox
 *                   example: example
 *                 password:
 *                   type: string
 *                   description: Password for the mailbox
 *                   example: P@ssw0rd
 *                 status:
 *                   type: string
 *                   enum: [ACTIVE, INACTIVE]
 *                   description: Status of the mailbox
 *                   example: ACTIVE
 *                 ipAddress:
 *                   type: string
 *                   description: IP Address associated with the mailbox
 *                   example: 192.168.0.1
 *                 adsPowerId:
 *                   type: string
 *                   description: Ads Power ID associated with the mailbox
 *                   example: 5678
 *     responses:
 *       201:
 *         description: Mailboxes created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Mailboxes created successfully
 *                 mailBoxes:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         format: uuid
 *                         description: Mailbox ID
 *                         example: 123e4567-e89b-12d3-a456-426614174000
 *                       email:
 *                         type: string
 *                         description: Mailbox email
 *                         example: example@mail.com
 *                       name:
 *                         type: string
 *                         description: Mailbox name
 *                         example: example
 *                       status:
 *                         type: string
 *                         enum: [ACTIVE, INACTIVE]
 *                         description: Status of the mailbox
 *                         example: ACTIVE
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         description: Date when the mailbox was created
 *                         example: 2024-10-17T15:04:14.203Z
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         description: Date when the mailbox was last updated
 *                         example: 2024-10-17T15:04:14.205Z
 *       400:
 *         description: Invalid or empty request list
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid or empty request list
 *       500:
 *         description: Error creating mailboxes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error creating mailboxes
 *                 error:
 *                   type: string
 */
router.post(
  "/create",
  mailBoxController.createMailBoxes.bind(mailBoxController)
);

/**
 * @swagger
 * /api/mailboxes/org/{orgId}:
 *   get:
 *     summary: Get mailboxes by organization ID
 *     description: Fetches all mailboxes associated with a specific organization ID.
 *     parameters:
 *       - in: path
 *         name: orgId
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *         description: Organization ID for which to fetch the mailboxes
 *         example: 123e4567-e89b-12d3-a456-426614174000
 *     responses:
 *       200:
 *         description: A list of mailboxes associated with the organization ID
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
 *                     description: Mailbox ID
 *                     example: 123e4567-e89b-12d3-a456-426614174000
 *                   orgId:
 *                     type: string
 *                     format: uuid
 *                     description: Organization ID to which the mailbox belongs
 *                     example: 123e4567-e89b-12d3-a456-426614174000
 *                   email:
 *                     type: string
 *                     description: Email of the mailbox
 *                     example: example@mail.com
 *                   status:
 *                     type: string
 *                     enum: [ACTIVE, INACTIVE]
 *                     description: Status of the mailbox
 *                     example: ACTIVE
 *                   ipAddress:
 *                     type: string
 *                     description: IP address associated with the mailbox
 *                     example: 192.168.0.1
 *                   adsPowerId:
 *                     type: string
 *                     description: Ads Power ID associated with the mailbox
 *                     example: 5678
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     description: Date when the mailbox was created
 *                     example: 2024-10-17T15:04:14.203Z
 *                   updatedAt:
 *                     type: string
 *                     format: date-time
 *                     description: Date when the mailbox was last updated
 *                     example: 2024-10-17T15:04:14.205Z
 *       400:
 *         description: orgId is required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: orgId is required
 *       404:
 *         description: No mailboxes found for the given orgId
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: No mailboxes found for this orgId
 *       500:
 *         description: Error fetching mailboxes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error fetching mailboxes
 *                 error:
 *                   type: string
 */
router.get(
  "/org/:orgId",
  mailBoxController.getMailBoxesByOrgId.bind(mailBoxController)
);

router.get(
  "/:id",
  mailBoxController.getMailBoxesByOrgId.bind(mailBoxController)
);

/**
 * @swagger
 * /api/mailboxes/update/{id}:
 *   put:
 *     summary: Update IP address and Ads Power ID of a MailBox
 *     description: Updates the `ipAddress` and `adsPowerId` for a MailBox identified by its `id`.
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: The unique identifier (UUID) of the MailBox to update.
 *         schema:
 *           type: string
 *           format: uuid
 *           example: 123e4567-e89b-12d3-a456-426614174000
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               oAuthToken:
 *                 type: string
 *                 description: The new oAuthToken of the MailBox
 *                 example: 192.168.0.1
 *               otherMetadata:
 *                 type: JSON
 *                 description: The new otherMetadata for the MailBox
 *                 example: ads12345
 *     responses:
 *       200:
 *         description: MailBox updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: MailBox updated successfully
 *                 mailBox:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                       description: MailBox ID
 *                       example: 123e4567-e89b-12d3-a456-426614174000
 *                     ipAddress:
 *                       type: string
 *                       description: Updated IP address of the MailBox
 *                       example: 192.168.0.1
 *                     adsPowerId:
 *                       type: string
 *                       description: Updated Ads Power ID of the MailBox
 *                       example: ads12345
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       description: Date when the MailBox was last updated
 *                       example: 2024-10-17T15:04:14.205Z
 *       400:
 *         description: Invalid request, missing or invalid `ipAddress` or `adsPowerId`.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Invalid request data
 *       404:
 *         description: MailBox not found with the given `id`.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: MailBox not found
 *       500:
 *         description: Error updating MailBox.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error updating MailBox
 *                 error:
 *                   type: string
 */
router.put(
  "/update/:id",
  mailBoxController.updateMailBox.bind(mailBoxController)
);

export default router;
