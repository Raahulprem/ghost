import { Request, Response } from "express";
import { OrganizationServices } from "../services/organization.services";
import { createOrganizationRequest } from "utils/types/requests";
import { createOrganizationResponse } from "utils/types/responses";
import { MailBoxServices } from "services/mailBox.services";
import Organization from "models/organization.model";
import MailBox from "models/mailBox.model";
import { CampaignServices } from "services/campaign.services";
import Campaign from "models/campaign.model";

const organizationServices = new OrganizationServices();
const mailBoxServices = new MailBoxServices();
const campaignServices = new CampaignServices();
export class OrganizationController {
  createOrganization = async (req: Request, res: Response) => {
    try {
      const createOrganizationData = req.body as createOrganizationRequest;

      const { name, mailBoxType, userId, logo, description } =
        createOrganizationData;

      const org = await organizationServices.createOrganization({
        name,
        description,
        userId,
        logo,
        mailBoxType,
      });

      return res.status(201).json({
        message: "Organization created successfully",
        org,
      } as createOrganizationResponse);
    } catch (error) {
      console.error("Error creating organization:", error);
      return res
        .status(500)
        .json({ message: "Error creating organization", error });
    }
  };

  getAllOrganizations = async (_: unknown, res: Response) => {
    try {
      const organizations =
        (await organizationServices.getAllOrganizations()) as Organization[];
      let transformedOrganization = await Promise.all(
        organizations.map(async (element) => {
          const mailboxes = (await mailBoxServices.getMailBoxesByOrgId(
            element.id
          )) as MailBox[];

          const mailboxStatus = mailboxes.map((item) => {
            return item.status;
          });
          return {
            ...element,
            mailboxStatus: mailboxStatus,
          };
        })
      );

      console.log(transformedOrganization, "transformedOrganization");
      // return res.status(200).json(organizations);
      return res.status(200).json(transformedOrganization);
    } catch (error) {
      console.error("Error fetching organizations:", error);
      return res
        .status(500)
        .json({ message: "Error fetching organizations", error });
    }
  };

  async getOrganizationById(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const organization = await organizationServices.getOrganizationById(id);

      if (!organization) {
        return res.status(404).json({ message: "Organization not found" });
      }
      const mailboxes = (await mailBoxServices.getMailBoxesByOrgId(
        organization.id
      )) as MailBox[];

      const mailboxStatus = mailboxes.map((item) => {
        return item.status;
      });

      const campaigns = (await campaignServices.getCampaignsByOrgId(
        organization.id
      )) as Campaign[];

      const campaignNames = campaigns.map((campaign) => campaign.name);

      return res.status(200).json({
        ...organization,
        mailboxStatus: mailboxStatus,
        campaignNames,
      });
    } catch (error) {
      console.error("Error fetching organization:", error);
      return res.status(500).json({ message: "An error occurred", error });
    }
  }
}
