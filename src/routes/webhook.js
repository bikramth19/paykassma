import express from "express";

const router = express.Router();

router.post("/webhook", (req, res) => {
  console.log("🔔 PayKassma Webhook:", req.body);

  // TODO:
  // verify signature
  // credit wallet
  // update transaction status

  res.json({ ok: true });
});

export default router;
