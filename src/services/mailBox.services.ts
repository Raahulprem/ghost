import { randomUUID } from "crypto";
import MailBox from "models/mailBox.model";
import { createMailBoxRequest } from "utils/types/requests";

export class MailBoxServices {
  async createMailBox(createMailBox: createMailBoxRequest) {
    const mailBox = await MailBox.create({
      id: randomUUID(),
      orgId: createMailBox.orgId,
      email: createMailBox.email,
      password: createMailBox.password,
      status: createMailBox.status,
      name: createMailBox.name,
      ipAddress: createMailBox.ipAddress,
      adsPowerId: createMailBox.adsPowerId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    return mailBox;
  }

  //Based on the Organization ID
  async getMailBoxesByOrgId(orgId: string) {
    try {
      const mailBoxes = await MailBox.findAll({
        where: { orgId },
      });
      return mailBoxes;
    } catch (error) {
      throw new Error("Error fetching MailBoxes for orgId: " + error.message);
    }
  }

  async getMailBoxesById(id: string) {
    try {
      const mailBox = await MailBox.findByPk(id);
      return mailBox;
    } catch (error) {
      throw new Error("Error fetching MailBoxes for orgId: " + error.message);
    }
  }

  //Update the Ip Address and Ads Power Id
  async updateMailBoxById(id: string, oAuthToken: string, otherMetadata: any) {
    try {
      // Find the mailbox by id
      const mailBox = await MailBox.findByPk(id);

      if (!mailBox) {
        return null; // Mailbox not found
      }

      // Update the fields
      mailBox.oAuthToken = oAuthToken;
      mailBox.otherMetadata = otherMetadata;

      // Save the changes
      await mailBox.save();

      return mailBox;
    } catch (error) {
      console.error("Error updating MailBox:", error);
      throw new Error("Error updating MailBox");
    }
  }
}
