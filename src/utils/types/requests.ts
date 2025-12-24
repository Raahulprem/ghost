import { Lead_Status } from "utils/enums/lead.enums";
import { Status as MailStatus } from "utils/enums/mailBox.enums";
import { MailBoxType } from "utils/enums/organization.enums";

export interface createOrganizationRequest {
  name: string;
  description: string;
  userId: string;
  logo: string;
  mailBoxType: MailBoxType;
}

export interface createMailBoxRequest {
  orgId: string;
  email: string;
  password: string;
  status: MailStatus;
  ipAddress: String;
  adsPowerId: String;
  name: String;
}

export interface CreateCampaignRequest {
  orgId: string;
  name: string;
  companyName: string;
  followUpFrequency: string;
  noOfRounds: string;
  dailyNoOfSchedules: number;
  mailsPerSchedule: number;
  gapBetweenSchedule: number; // in hours
  startDate: string;
  endDate: string;
}

export interface CreateContextRequest {
  campaignId: string;
  contexts: string[];
}

export interface CreateContextRequests {
  campaignId: string;
  context: string;
  mailStage: number;
}

export interface CreateLeadRequest {
  campaignId: string;
  email: string;
  name: string;
  meta?: Record<string, any>;
  status: Lead_Status;
}
