import { randomUUID, UUID } from "crypto";
import Organization from "../models/organization.model";
import { MailBoxType, Status } from "utils/enums/organization.enums";
import { createOrganizationRequest } from "utils/types/requests";

export class OrganizationServices {
  async createOrganization(createOrganization: createOrganizationRequest) {
    return await Organization.create({
      name: createOrganization.name,
      description: createOrganization.description,
      userId: createOrganization.userId, // Changed to camelCase
      logo: createOrganization.logo,
      mailBoxType: createOrganization.mailBoxType, // Changed to camelCase
      status: Status.ACTIVE,
      createdAt: Date.now(), // Changed to camelCase
      updatedAt: Date.now(), // Changed to camelCase
      id: randomUUID(),
    });
  }

  async getAllOrganizations() {
    try {
      const organizations = await Organization.findAll();
      const temp = organizations.map((org) => org.toJSON());
      return temp;
    } catch (error) {
      throw new Error(`Error fetching organizations: ${error.message}`);
    }
  }

  async getOrganizationById(id: string) {
    return (await Organization.findOne({ where: { id } })).toJSON();
  }
}
