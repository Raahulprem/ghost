import Context from "models/context.model";
import {
  CreateContextRequest,
  CreateContextRequests,
} from "utils/types/requests";

export class ContextServices {
  async createContext(createContextRequests: CreateContextRequests[]) {
    try {
      const contexts = Context.bulkCreate(
        createContextRequests.map((context) => ({ ...context }))
      );
      return contexts;
    } catch (error) {
      console.error("Error creating context:", error);
      throw new Error("Error creating context");
    }
  }

  async getContextsByCampaignId(campaignId: string) {
    try {
      const contexts = await Context.findAll({
        where: { campaignId },
      });
      return contexts;
    } catch (error) {
      console.error("Error fetching contexts:", error);
      throw new Error("Error fetching contexts");
    }
  }
}
