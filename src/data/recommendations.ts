import { AgeGroup, DistressLevel, MentalHealthConcern } from '@/types/chat';

interface Recommendation {
  title: string;
  description: string;
  icon: string;
  category: 'breathing' | 'meditation' | 'grounding' | 'journaling' | 'lifestyle' | 'affirmation';
}

interface RecommendationSet {
  [concern: string]: {
    [level: string]: Recommendation[];
  };
}

const breathingExercises: Recommendation[] = [
  {
    title: "4-7-8 Breathing",
    description: "Breathe in for 4 seconds, hold for 7 seconds, breathe out for 8 seconds. Repeat 4 times. This activates your parasympathetic nervous system.",
    icon: "🌬️",
    category: "breathing"
  },
  {
    title: "Box Breathing",
    description: "Breathe in for 4 counts, hold for 4, breathe out for 4, hold for 4. Visualize tracing a square. Great for instant calm.",
    icon: "📦",
    category: "breathing"
  },
  {
    title: "Belly Breathing",
    description: "Place one hand on your chest and one on your belly. Breathe deeply so only your belly rises. Do this for 5-10 breaths.",
    icon: "🫁",
    category: "breathing"
  }
];

const meditationExercises: Recommendation[] = [
  {
    title: "5-Minute Body Scan",
    description: "Close your eyes. Starting from your toes, slowly bring awareness to each body part, noticing sensations without judgment. Move up to the top of your head.",
    icon: "🧘",
    category: "meditation"
  },
  {
    title: "Loving-Kindness Meditation",
    description: "Sit quietly and repeat: 'May I be happy. May I be healthy. May I be at peace.' Then extend these wishes to loved ones, then to all beings.",
    icon: "💝",
    category: "meditation"
  },
  {
    title: "Mindful Moment",
    description: "Set a timer for 3 minutes. Focus only on your breath. When thoughts arise, acknowledge them and gently return focus to breathing.",
    icon: "⏱️",
    category: "meditation"
  }
];

const groundingTechniques: Recommendation[] = [
  {
    title: "5-4-3-2-1 Technique",
    description: "Notice 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste. This anchors you to the present.",
    icon: "🌿",
    category: "grounding"
  },
  {
    title: "Cold Water Grounding",
    description: "Hold ice cubes or splash cold water on your face. The sensation helps interrupt anxious thoughts and brings you back to the present moment.",
    icon: "💧",
    category: "grounding"
  },
  {
    title: "Feet on Ground",
    description: "Remove your shoes and press your feet firmly into the floor. Feel the texture and temperature. Notice the connection between you and the earth.",
    icon: "👣",
    category: "grounding"
  }
];

const journalingPrompts: Recommendation[] = [
  {
    title: "Gratitude Journal",
    description: "Write down 3 things you're grateful for today, no matter how small. This practice rewires your brain to notice positives.",
    icon: "📝",
    category: "journaling"
  },
  {
    title: "Emotion Processing",
    description: "Write freely about what you're feeling without judgment. Don't worry about grammar—just let your thoughts flow onto paper.",
    icon: "✍️",
    category: "journaling"
  },
  {
    title: "Future Self Letter",
    description: "Write a letter to yourself one year from now. What do you hope for? What would you like to tell your future self?",
    icon: "💌",
    category: "journaling"
  }
];

const lifestyleTips: Recommendation[] = [
  {
    title: "Sleep Hygiene",
    description: "Aim for consistent sleep times. Avoid screens 1 hour before bed. Keep your room cool and dark. These small changes improve sleep quality.",
    icon: "😴",
    category: "lifestyle"
  },
  {
    title: "Movement Break",
    description: "Take a 10-minute walk outside. Gentle movement and natural light boost serotonin and help regulate mood.",
    icon: "🚶",
    category: "lifestyle"
  },
  {
    title: "Connection Time",
    description: "Reach out to someone today—a text, call, or coffee. Human connection is one of the most powerful mood boosters.",
    icon: "🤝",
    category: "lifestyle"
  },
  {
    title: "Digital Detox Hour",
    description: "Spend one hour without any screens. Read, draw, cook, or simply sit with your thoughts. Notice how it feels.",
    icon: "📵",
    category: "lifestyle"
  }
];

const affirmations: Recommendation[] = [
  {
    title: "Self-Compassion Affirmation",
    description: "Repeat: 'I am doing my best with what I have. I deserve kindness, especially from myself. I am worthy of love and peace.'",
    icon: "💜",
    category: "affirmation"
  },
  {
    title: "Strength Affirmation",
    description: "Say to yourself: 'I have faced difficult times before and I have survived. I am stronger than I know. This too shall pass.'",
    icon: "💪",
    category: "affirmation"
  },
  {
    title: "Present Moment Affirmation",
    description: "Remind yourself: 'Right now, in this moment, I am safe. I can only live one moment at a time, and this moment is okay.'",
    icon: "🌟",
    category: "affirmation"
  }
];

export const getRecommendations = (
  concern: MentalHealthConcern,
  level: DistressLevel,
  ageGroup: AgeGroup
): Recommendation[] => {
  const recommendations: Recommendation[] = [];
  
  // Always include breathing
  recommendations.push(breathingExercises[0]);
  
  // Add based on concern
  switch (concern) {
    case 'anxiety':
    case 'social-anxiety':
      recommendations.push(groundingTechniques[0], breathingExercises[1]);
      if (level !== 'mild') {
        recommendations.push(groundingTechniques[1]);
      }
      break;
    case 'stress':
    case 'overthinking':
      recommendations.push(meditationExercises[2], groundingTechniques[0]);
      if (ageGroup !== 'child') {
        recommendations.push(journalingPrompts[1]);
      }
      break;
    case 'depression':
      recommendations.push(affirmations[0], lifestyleTips[1]);
      if (ageGroup !== 'child') {
        recommendations.push(journalingPrompts[0]);
      }
      break;
    case 'loneliness':
      recommendations.push(affirmations[0], lifestyleTips[2]);
      recommendations.push(meditationExercises[1]);
      break;
    case 'anger':
      recommendations.push(breathingExercises[1], groundingTechniques[1]);
      if (ageGroup !== 'child') {
        recommendations.push(journalingPrompts[1]);
      }
      break;
    case 'sleep':
      recommendations.push(lifestyleTips[0], meditationExercises[0]);
      recommendations.push(breathingExercises[0]);
      break;
    default:
      recommendations.push(groundingTechniques[0], affirmations[2]);
  }
  
  // Add based on severity
  if (level === 'high') {
    recommendations.push(affirmations[1]);
    if (ageGroup === 'adult' || ageGroup === 'senior') {
      recommendations.push(lifestyleTips[2]); // Connection
    }
  }
  
  // Age-specific additions
  if (ageGroup === 'teen' || ageGroup === 'adult') {
    if (!recommendations.some(r => r.category === 'journaling')) {
      recommendations.push(journalingPrompts[2]);
    }
  }
  
  // Remove duplicates and limit
  const unique = recommendations.filter((r, i, arr) => 
    arr.findIndex(x => x.title === r.title) === i
  );
  
  return unique.slice(0, 6);
};

export const getEmergencyResources = (): string => {
  return `If you're in crisis or having thoughts of self-harm, please reach out:

🆘 **National Suicide Prevention Lifeline (US):** 988
📱 **Crisis Text Line:** Text HOME to 741741
🌍 **International Association for Suicide Prevention:** https://www.iasp.info/resources/Crisis_Centres/

Remember: You are not alone, and help is available 24/7.`;
};

export const getDisclaimer = (): string => {
  return `⚠️ **Important Disclaimer**

This chatbot is designed to provide emotional support and wellness guidance. It is **not a replacement for professional mental health care**.

If you are experiencing a mental health crisis, please contact a qualified healthcare provider or emergency services immediately.`;
};
