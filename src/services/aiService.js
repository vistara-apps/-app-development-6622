import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateCharityRecommendations = async (userValues) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are an AI assistant that recommends charities based on user values. 
          Return recommendations as a JSON array with this exact structure:
          [
            {
              "id": "unique_id",
              "name": "Charity Name",
              "description": "Brief description",
              "impactArea": "Primary focus area",
              "impactMetric": "Specific measurable impact",
              "recommendationScore": 95,
              "website": "https://charity-website.org"
            }
          ]
          Provide 3-5 high-quality charity recommendations.`
        },
        {
          role: 'user',
          content: `Recommend charities for someone who values: ${userValues.join(', ')}`
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    const content = response.choices[0].message.content;
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    // Fallback recommendations if AI fails
    return getFallbackRecommendations(userValues);
  } catch (error) {
    console.error('AI recommendation error:', error);
    return getFallbackRecommendations(userValues);
  }
};

const getFallbackRecommendations = (userValues) => {
  const fallbackCharities = [
    {
      id: "charity-1",
      name: "Clean Water Foundation",
      description: "Providing clean water access to communities worldwide",
      impactArea: "Water & Sanitation",
      impactMetric: "10,000+ people served with clean water",
      recommendationScore: 92,
      website: "https://cleanwater.org"
    },
    {
      id: "charity-2",
      name: "Education for All",
      description: "Building schools and providing educational resources",
      impactArea: "Education",
      impactMetric: "500+ schools built, 25,000+ students educated",
      recommendationScore: 88,
      website: "https://educationforall.org"
    },
    {
      id: "charity-3",
      name: "Green Future Initiative",
      description: "Fighting climate change through reforestation",
      impactArea: "Environment",
      impactMetric: "1 million trees planted, 50,000 tons CO2 offset",
      recommendationScore: 90,
      website: "https://greenfuture.org"
    }
  ];

  return fallbackCharities.slice(0, 3);
};