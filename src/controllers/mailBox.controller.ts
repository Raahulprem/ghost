import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { createMailBoxRequest } from "utils/types/requests";
import { MailBoxServices } from "services/mailBox.services";

const mailBoxServices = new MailBoxServices();

export class MailBoxController {
  createMailBoxes = async (req: Request, res: Response) => {
    try {
      const mailBoxRequests = req.body as createMailBoxRequest[];

      if (!Array.isArray(mailBoxRequests) || mailBoxRequests.length === 0) {
        return res
          .status(400)
          .json({ message: "Invalid or empty request list" });
      }

      const createdMailBoxes = await Promise.all(
        mailBoxRequests.map(async (mailBoxData) => {
          return await mailBoxServices.createMailBox(mailBoxData);
        })
      );

      return res.status(201).json({
        message: "Mailboxes created successfully",
        mailBoxes: createdMailBoxes,
      });
    } catch (error) {
      console.error("Error creating mailboxes:", error);
      return res.status(500).json({
        message: "Error creating mailboxes",
        error: error.message,
      });
    }
  };

  getMailBoxesByOrgId = async (req: Request, res: Response) => {
    try {
      const { orgId } = req.params;

      if (!orgId) {
        return res.status(400).json({ message: "orgId is required" });
      }

      const mailBoxes = await mailBoxServices.getMailBoxesByOrgId(orgId);

      if (mailBoxes.length === 0) {
        return res
          .status(404)
          .json({ message: "No mailboxes found for this orgId" });
      }

      return res.status(200).json(mailBoxes);
    } catch (error) {
      console.error("Error fetching mailboxes:", error);
      return res.status(500).json({
        message: "Error fetching mailboxes",
        error: error.message,
      });
    }
  };

  getMailBoxesById = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ message: "id is required" });
      }

      const mailBoxes = await mailBoxServices.getMailBoxesById(id);

      return res.status(200).json(mailBoxes);
    } catch (error) {
      console.error("Error fetching mailboxes:", error);
      return res.status(500).json({
        message: "Error fetching mailboxes",
        error: error.message,
      });
    }
  };

  async updateMailBox(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { oAuthToken, otherMetadata } = req.body;

      // Ensure that both oAuthToken and otherMetadata are provided in the request body
      if (!oAuthToken || !otherMetadata) {
        return res.status(400).json({
          message:
            "Both oAuthToken and otherMetadata are required for the update",
        });
      }

      const updatedMailBox = await mailBoxServices.updateMailBoxById(
        id,
        oAuthToken,
        otherMetadata
      );

      if (!updatedMailBox) {
        return res.status(404).json({ message: "MailBox not found" });
      }

      return res.status(200).json({
        message: "MailBox updated successfully",
        mailBox: updatedMailBox,
      });
    } catch (error) {
      console.error("Error updating MailBox:", error);
      return res
        .status(500)
        .json({ message: "Error updating MailBox", error: error.message });
    }
  }
}
