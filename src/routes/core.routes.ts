import { CampaignController } from "controllers/campaign.controller";
import { LeadController } from "controllers/lead.controller";
import { Router } from "express";

const router = Router();
const leadController = new LeadController();
const campaignController = new CampaignController();
router.post("/leads/update", leadController.updateLead.bind(leadController));
router.post(
  "/run/:id",
  campaignController.runCampaign.bind(campaignController)
);
export default router;
