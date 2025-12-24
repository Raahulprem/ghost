import Campaign from "models/campaign.model";
import Context from "models/context.model";
import Organization from "models/organization.model";

export interface createOrganizationResponse {
  message: string;
  org: Organization;
}

export interface CreateCampaignResponse {
  message: string;
  campaign: Campaign;
}

export interface CreateContextResponse {
  message: String;
  contexts: Context[];
}

export interface ContextResponse {
  message: String;
  contexts: Context[];
}
