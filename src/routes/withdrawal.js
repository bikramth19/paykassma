import express from "express";
import axios from "axios";
import { paykassmaConfig } from "../config/paykassma.js";
import { generateSignature } from "../utils/signature.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { userId, amount, wallet } = req.body;

    const payload = {
      project_id: paykassmaConfig.projectId,
      order_id: `WD_${Date.now()}`,
      amount,
      currency: "USD",
      user_id: userId,
      wallet
    };

    const sign = generateSignature(payload, paykassmaConfig.privateKey);

    const response = await axios.post(
      `${paykassmaConfig.baseUrl}/withdrawal`,
      payload,
      {
        headers: {
          "X-API-KEY": paykassmaConfig.apiKey,
          "X-ACCESS-KEY": paykassmaConfig.accessKey,
          "X-SIGNATURE": sign
        }
      }
    );

    res.json({ success: true, data: response.data });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ success: false });
  }
});

export default router;
