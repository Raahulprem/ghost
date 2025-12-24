import Lead from "models/lead.model";
import { Lead_Status } from "utils/enums/lead.enums";
import { CreateLeadRequest } from "utils/types/requests";

export class LeadServices {
  async createLead(createLeadRequests: CreateLeadRequest[]) {
    try {
      const leads = await Lead.bulkCreate(
        createLeadRequests.map((lead) => ({ ...lead }))
      );
      return leads;
    } catch (error) {
      console.error("Error creating lead:", error);
      throw new Error("Error creating lead");
    }
  }

  async getLeadsByCampaignId(campaignId: string) {
    // Changed to camelCase
    try {
      const leads = await Lead.findAll({
        where: { campaignId }, // Changed to camelCase
      });
      return leads;
    } catch (error) {
      console.error("Error fetching leads:", error);
      throw new Error("Error fetching leads");
    }
  }

  async updateLead(
    id: string,
    updateFields: { mailBoxId?: string; legacyId?: string } // Changed to camelCase
  ) {
    try {
      const lead = await Lead.findByPk(id);

      if (!lead) {
        throw new Error(`Lead with id ${id} not found`);
      }

      if (updateFields.mailBoxId) {
        // Changed to camelCase
        lead.mailBoxId = updateFields.mailBoxId; // Changed to camelCase
      }

      if (updateFields.legacyId) {
        // Changed to camelCase
        lead.legacyId = updateFields.legacyId; // Changed to camelCase
      }

      await lead.save();
      return lead;
    } catch (error) {
      console.error("Error updating lead:", error);
      throw new Error("Error updating lead");
    }
  }

  async getLeadsByStatus(status: string, limit: number, campaignId: string) {
    try {
      const leads = await Lead.findAll({
        where: { leadStatus: status, campaignId: campaignId },
        limit: limit, // Limit the results based on the provided limit
      });
      return leads;
    } catch (error) {
      console.error("Error fetching leads:", error);
      throw new Error("Error fetching leads");
    }
  }
}
