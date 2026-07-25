// Simulates order tracking since there's no real shipping carrier connected.
// Stage thresholds (days since the order was placed) roughly match the
// policy already published on the Shipping & Returns page: processed/shipped
// within 2-4 business days, delivered within another 3-7 days after that.

const STAGES = ["placed", "shipped", "out_for_delivery", "delivered"];

const STAGE_LABELS = {
  placed: "Order Placed",
  shipped: "Shipped",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
};

const DAY_MS = 24 * 60 * 60 * 1000;
const STAGE_THRESHOLD_DAYS = { shipped: 2, out_for_delivery: 5, delivered: 7 };

function currentStageKey(createdAt) {
  const daysElapsed = (Date.now() - new Date(createdAt).getTime()) / DAY_MS;
  if (daysElapsed >= STAGE_THRESHOLD_DAYS.delivered) return "delivered";
  if (daysElapsed >= STAGE_THRESHOLD_DAYS.out_for_delivery) return "out_for_delivery";
  if (daysElapsed >= STAGE_THRESHOLD_DAYS.shipped) return "shipped";
  return "placed";
}

function buildTracking(createdAt) {
  const stageKey = currentStageKey(createdAt);
  const currentIndex = STAGES.indexOf(stageKey);
  const isFinalStage = stageKey === "delivered";

  return {
    currentStageLabel: STAGE_LABELS[stageKey],
    trackingSteps: STAGES.map((key, i) => ({
      key,
      label: STAGE_LABELS[key],
      // The current step reads as "in progress", not checked off — unless
      // it's the final stage, where "current" and "done" are the same thing.
      completed: i < currentIndex || (i === currentIndex && isFinalStage),
      current: i === currentIndex && !isFinalStage,
    })),
  };
}

module.exports = { buildTracking };
