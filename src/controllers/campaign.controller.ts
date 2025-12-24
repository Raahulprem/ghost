import { Request, Response } from "express";
import MailBox from "models/mailBox.model";
import Organization from "models/organization.model";
import { CampaignServices } from "services/campaign.services";
import { MailBoxServices } from "services/mailBox.services";
import { OrganizationServices } from "services/organization.services";
import { CreateCampaignRequest } from "utils/types/requests";
import { CreateCampaignResponse } from "utils/types/responses";
import axios from "axios";
import Campaign from "models/campaign.model";
import { MailBoxType } from "utils/enums/organization.enums";

const campaignServices = new CampaignServices();
const mailBoxServices = new MailBoxServices();
const organizationServices = new OrganizationServices();
export class CampaignController {
  createCampaign = async (req: Request, res: Response) => {
    try {
      const createCampaignData = req.body as CreateCampaignRequest; // Cast the request body to the appropriate type

      const campaign = await campaignServices.createCampaign(
        createCampaignData
      );

      return res.status(201).json({
        message: "Campaign created successfully",
        campaign,
      } as CreateCampaignResponse); // Cast the response to the appropriate type
    } catch (error) {
      console.error("Error creating campaign:", error);
      return res
        .status(500)
        .json({ message: "Error creating campaign", error });
    }
  };

  async findAllCampaigns(req: Request, res: Response) {
    try {
      const campaigns = await campaignServices.findAllCampaigns();

      const transformedCampaigns = await Promise.all(
        campaigns.map(async (element) => {
          const [mailboxes, org] = await Promise.all([
            mailBoxServices.getMailBoxesByOrgId(element.orgId) as Promise<
              MailBox[]
            >,
            organizationServices.getOrganizationById(
              element.orgId
            ) as Promise<Organization>,
          ]);

          return {
            ...element,
            mailboxCount: mailboxes.length,
            mailBoxType: org.mailBoxType,
            orgName: org.name,
          };
        })
      );

      return res.status(200).json(transformedCampaigns);
    } catch (error) {
      console.error("Error fetching campaigns:", error);
      return res
        .status(500)
        .json({ message: "Error fetching campaigns", error });
    }
  }

  async getCampaignById(req: Request, res: Response) {
    const { id } = req.params;

    try {
      const campaign = await campaignServices.getCampaignById(id);

      if (!campaign) {
        return res.status(404).json({ message: "Campaign not found" });
      }

      // Check if orgId exists in the campaign before proceeding
      if (!campaign.orgId) {
        return res
          .status(400)
          .json({ message: "Organization ID not found in campaign" });
      }

      const [mailboxes, org] = await Promise.all([
        mailBoxServices.getMailBoxesByOrgId(campaign.orgId) as Promise<
          MailBox[]
        >,
        organizationServices.getOrganizationById(
          campaign.orgId
        ) as Promise<Organization | null>,
      ]);

      if (!org) {
        return res.status(404).json({ message: "Organization not found" });
      }

      return res.status(200).json({
        ...campaign,
        mailboxCount: mailboxes.length,
        mailBoxType: org.mailBoxType,
        orgName: org.name,
      });
    } catch (error) {
      console.error("Error fetching campaign:", error);
      return res.status(500).json({ message: "An error occurred", error });
    }
  }

  runCampaign = async (req: Request, res: Response) => {
    const { id } = req.params;
    console.log("------------------");
    console.log("id");
    console.log("------------------");

    try {
      const campaign = (await campaignServices.getCampaignById(id)) as Campaign;
      // Prepare the data to be sent to the Python API
      const payload = {
        start_time: campaign.startDate,
        end_time: campaign.endDate,
        gap: campaign.gapBetweenSchedule,
        esp: MailBoxType.GOOGLE,
        no_of_followups: 0,
        no_of_scheduled: campaign.noOfRounds,
        mails_per_round: campaign.mailsPerSchedule,
        campaign_id: id,
        org_id: campaign.orgId,
      };

      // Call the Python API
      const response = await axios.post(
        "http://localhost:5050/campaign/run",
        payload
      );

      // Return the response from the Python server
      return res.status(response.status).json(response.data);
    } catch (error) {
      console.error("Error running campaign:", error);
      return res
        .status(500)
        .json({ message: "Error running campaign", error: error.message });
    }
  };
}
