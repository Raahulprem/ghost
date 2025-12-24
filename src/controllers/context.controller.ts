import { Request, Response } from "express";
import { ContextServices } from "services/context.services";
import { CreateContextRequest } from "utils/types/requests";
import { ContextResponse, CreateContextResponse } from "utils/types/responses";

const contextServices = new ContextServices();
export class ContextController {
  async createContext(req: Request, res: Response) {
    try {
      const createContextData = req.body as CreateContextRequest;

      if (
        !Array.isArray(createContextData?.contexts) ||
        createContextData?.contexts?.length === 0
      ) {
        return res
          .status(400)
          .json({ message: "Invalid or empty request list" });
      }

      const transformedContext = createContextData?.contexts.map(
        (context, index) => ({
          context,
          campaignId: createContextData?.campaignId,
          mailStage: index,
        })
      );

      const contexts = await contextServices.createContext(transformedContext);

      return res.status(201).json({
        message: "Context created successfully",
        contexts,
      } as CreateContextResponse);
    } catch (error) {
      console.error("Error creating context:", error);
      return res.status(500).json({ message: "Error creating context", error });
    }
  }

  async getContextsByCampaignId(req: Request, res: Response) {
    try {
      const { campaignId } = req.params;

      const contexts = await contextServices.getContextsByCampaignId(
        campaignId
      );

      return res.status(200).json({
        message: "Contexts fetched successfully",
        contexts,
      } as ContextResponse);
    } catch (error) {
      console.error("Error fetching contexts:", error);
      return res
        .status(500)
        .json({ message: "Error fetching contexts", error });
    }
  }
}
