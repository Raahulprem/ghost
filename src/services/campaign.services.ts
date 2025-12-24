import Campaign from "models/campaign.model";
import { Status } from "utils/enums/campaign.enums";
import { CreateCampaignRequest } from "utils/types/requests";

export class CampaignServices {
  async createCampaign(createCampaignData: CreateCampaignRequest) {
    try {
      const campaign = await Campaign.create({
        orgId: createCampaignData.orgId,
        name: createCampaignData.name,
        companyName: createCampaignData.companyName,
        followUpFrequency: createCampaignData.followUpFrequency,
        noOfRounds: createCampaignData.noOfRounds,
        dailyNoOfSchedules: createCampaignData.dailyNoOfSchedules,
        mailsPerSchedule: createCampaignData.mailsPerSchedule,
        gapBetweenSchedule: createCampaignData.gapBetweenSchedule,
        startDate: createCampaignData.startDate,
        endDate: createCampaignData.endDate,
        status: Status.PENDING,
      });

      return campaign;
    } catch (error) {
      console.error("Error creating campaign:", error);
      throw new Error("Error creating campaign");
    }
  }

  async findAllCampaigns() {
    try {
      const campaigns = await Campaign.findAll();
      return campaigns.map((campaign) => campaign.toJSON());
    } catch (error) {
      console.error("Error fetching campaigns:", error);
      throw new Error("Error fetching campaigns");
    }
  }

  async getCampaignById(id: string) {
    return (await Campaign.findOne({ where: { id } })).toJSON();
  }

  async getCampaignsByOrgId(orgId: string) {
    const campaigns = await Campaign.findAll({ where: { orgId } });
    return campaigns.map((campaign) => campaign.toJSON());
  }
}
