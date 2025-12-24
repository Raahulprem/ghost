import { Request, Response } from "express";
import Lead from "models/lead.model";

import { LeadServices } from "services/lead.services";
import { Lead_Status } from "utils/enums/lead.enums";
import { CreateLeadRequest } from "utils/types/requests";

const leadServices = new LeadServices();
export class LeadController {
  createLead = async (req: Request, res: Response) => {
    try {
      const createLeadData = req.body;
      const campaignId = createLeadData?.campaignId;
      const leadList = createLeadData?.leadList;

      if (!Array.isArray(leadList) || leadList.length === 0) {
        return res
          .status(400)
          .json({ message: "Invalid or empty request list" });
      }

      const transformedLeads = leadList.map((lead) => ({
        ...lead,
        campaignId: campaignId,
        leadStatus: Lead_Status.ACTIVE,
      }));

      const leads = await leadServices.createLead(transformedLeads);

      return res.status(201).json({
        message: "Lead created successfully",
        leads,
      });
    } catch (error) {
      console.error("Error creating lead:", error);
      return res.status(500).json({ message: "Error creating lead", error });
    }
  };

  getLeadsByCampaignId = async (req: Request, res: Response) => {
    try {
      const { campaignId } = req.params;

      const leads = await leadServices.getLeadsByCampaignId(campaignId);

      return res.status(200).json(leads);
    } catch (error) {
      console.error("Error fetching leads:", error);
      return res.status(500).json({ message: "Error fetching leads", error });
    }
  };

  updateLead = async (req: Request, res: Response) => {
    try {
      const { id, mailBoxId, legacyId, status } = req.body;
      if (!id) {
        return res.status(400).json({ message: "Lead id is required" });
      }
      const updatedLead = await leadServices.updateLead(id, {
        mailBoxId,
        legacyId,
      });

      return res.status(200).json({
        message: "Lead updated successfully",
        updatedLead,
      });
    } catch (error) {
      console.error("Error updating lead:", error);
      return res.status(500).json({ message: "Error updating lead", error });
    }
  };

  async getLeadsByCampaignAndStatus(req: Request, res: Response) {
    try {
      const { campaignId } = req.params;
      console.log("----------------");
      console.log(`campaign: ${campaignId}`);
      console.log("----------------");
      const { status } = req.query; // Get the status from query parameters
      const { limit } = req.query; // Get the limit from query parameters, e.g., ?limit=10
      const parsedLimit = parseInt(limit as string, 10) || 10; // Default to 10 if not provided

      if (!status) {
        return res.status(400).json({ message: "Status is required" });
      }

      const leads = await leadServices.getLeadsByStatus(
        status as string,
        parsedLimit,
        campaignId
      );

      return res.status(200).json({
        leads,
      });
    } catch (error) {
      console.error("Error fetching leads:", error);
      return res.status(500).json({ message: "Error fetching leads", error });
    }
  }
}
