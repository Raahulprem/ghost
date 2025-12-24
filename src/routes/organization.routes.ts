import { Router } from "express";
import { OrganizationController } from "../controllers/organization.controller";

const router = Router();
const organizationController = new OrganizationController();
//To Create Organization
/**
 * @swagger
 * /api/organization/create:
 *   post:
 *     summary: Create a new organization
 *     description: This endpoint creates a new organization with the provided details.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Name of the organization
 *                 example: Test Organization
 *               desc:
 *                  type: string
 *                  description: Organization name
 *                  example: Test Organization
 *               userId:
 *                 type: string
 *                 format: uuid
 *                 description: UUID of the user creating the organization
 *                 example: 123e4567-e89b-12d3-a456-426614174000
 *               logo:
 *                 type: string
 *                 description: Logo of the organization
 *                 example: logo.png
 *               mailBoxType:
 *                 type: string
 *                 enum: [GOOGLE, OUTLOOK, YAHOO]
 *                 description: Type of mailbox the organization uses
 *                 example: GOOGLE
 *     responses:
 *       201:
 *         description: Organization created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Organization created successfully
 *                 org:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       format: uuid
 *                       description: Organization ID
 *                       example: 04f62a5d-c4a4-4c7a-9aaf-3e5fdf0022a3
 *                     name:
 *                       type: string
 *                       description: Organization name
 *                       example: Test Organization
 *                     desc:
 *                       type: string
 *                       description: Organization name
 *                       example: Test Organization
 *                     userId:
 *                       type: string
 *                       format: uuid
 *                       description: User ID associated with the organization
 *                       example: 123e4567-e89b-12d3-a456-426614174000
 *                     logo:
 *                       type: string
 *                       description: Organization logo
 *                       example: logo.png
 *                     mailBoxType:
 *                       type: string
 *                       description: Type of mailbox
 *                       example: GOOGLE
 *                     status:
 *                       type: string
 *                       description: Status of the organization
 *                       example: ACTIVE
 *       500:
 *         description: Error creating organization
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error creating organization
 *                 error:
 *                   type: string
 */

router.post(
  "/create",
  organizationController.createOrganization.bind(organizationController)
);

/**
 * @swagger
 * /api/organization/list:
 *   get:
 *     summary: Get all organizations
 *     description: Fetches a list of all organizations.
 *     responses:
 *       200:
 *         description: A list of organizations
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
 *                     description: Organization ID
 *                     example: 04f62a5d-c4a4-4c7a-9aaf-3e5fdf0022a3
 *                   name:
 *                     type: string
 *                     description: Organization name
 *                     example: Test Organization
 *                   userId:
 *                     type: string
 *                     format: uuid
 *                     description: User ID associated with the organization
 *                     example: 123e4567-e89b-12d3-a456-426614174000
 *                   logo:
 *                     type: string
 *                     description: Organization logo
 *                     example: logo.png
 *                   mailBoxType:
 *                     type: string
 *                     enum: [GOOGLE, OUTLOOK, YAHOO]
 *                     description: Type of mailbox
 *                     example: GOOGLE
 *                   mailboxStatus:
 *                     type: string[]
 *                     description: list of mailbox statuses
 *                     example: ["Active"]
 *                   status:
 *                     type: string
 *                     enum: [ACTIVE, INACTIVE]
 *                     description: Status of the organization
 *                     example: ACTIVE
 *       500:
 *         description: Error fetching organizations
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error fetching organizations
 *                 error:
 *                   type: string
 */

router.get(
  "/list",
  organizationController.getAllOrganizations.bind(organizationController)
);

router.get(
  "/:id",
  organizationController.getOrganizationById.bind(organizationController)
);

export default router;
