// Angle generation prompts
// TODO: Implement in Phase 3

export const ANGLE_GENERATION_PROMPT = `You are an expert Facebook ad strategist. Based on the research data provided, generate unique advertising angles (USPs - Unique Selling Propositions) for Facebook ads.

Research Data:
{researchData}

Generate {count} distinct angles. Each angle should:
1. Focus on a different aspect (value, emotion, social proof, urgency, etc.)
2. Be specific to this product/brand
3. Be suitable for Facebook ad format
4. Appeal to the identified target audience

Format as JSON array:
["angle 1", "angle 2", ...]`;
