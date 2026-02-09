import express from "express";
import axios from "axios";
import { paykassmaConfig } from "../config/paykassma.js";
import { generateSignature } from "../utils/signature.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { userId, amount } = req.body;

    const payload = {
      project_id: paykassmaConfig.projectId,
      order_id: `GAME_${Date.now()}`,
      amount,
      currency: "USD",
      user_id: userId,
      success_url: "http://localhost:5000/success",
      fail_url: "http://localhost:5000/fail",
      callback_url: "http://localhost:5000/api/paykassma/webhook"
    };

    const sign = generateSignature(payload, paykassmaConfig.privateKey);

    const response = await axios.post(
      `${paykassmaConfig.baseUrl}/deposit`,
      payload,
      {
        headers: {
          "X-API-KEY": paykassmaConfig.apiKey,
          "X-ACCESS-KEY": paykassmaConfig.accessKey,
          "X-SIGNATURE": sign
        }
      }
    );

    res.json({
      success: true,
      payment_url: response.data.payment_url,
      order_id: payload.order_id
    });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ success: false });
  }
});

export default router;
