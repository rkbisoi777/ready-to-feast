// Delivery area: Andheri to Bandra, and Bandra to Parel (Mumbai).
// TODO(owner): confirm this list with the business — add or remove localities and pincodes here only.

export const deliveryRegion = "Andheri to Parel";

export const localities = [
  "Andheri East",
  "Andheri West",
  "Vile Parle",
  "Santacruz",
  "Khar",
  "Bandra",
  "Mahim",
  "Dadar",
  "Prabhadevi",
  "Worli",
  "Lower Parel",
  "Parel",
];

/** Pincodes we deliver to. Checkout rejects anything not on this list. */
export const pincodes: Record<string, string> = {
  "400053": "Andheri West",
  "400058": "Andheri West",
  "400061": "Andheri West (Versova)",
  "400069": "Andheri East",
  "400093": "Andheri East (Chakala / MIDC)",
  "400059": "Andheri East (Marol)",
  "400099": "Andheri East (Sahar)",
  "400056": "Vile Parle West",
  "400057": "Vile Parle East",
  "400054": "Santacruz West",
  "400055": "Santacruz East",
  "400098": "Santacruz East (Kalina)",
  "400052": "Khar",
  "400050": "Bandra West",
  "400051": "Bandra East",
  "400016": "Mahim",
  "400028": "Dadar West",
  "400014": "Dadar East",
  "400025": "Prabhadevi",
  "400018": "Worli",
  "400030": "Worli",
  "400013": "Lower Parel",
  "400012": "Parel",
};

export const isDeliverable = (pincode: string) => pincode.trim() in pincodes;
