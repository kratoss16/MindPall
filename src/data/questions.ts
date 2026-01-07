import { AgeGroup, MentalHealthConcern, ChatOption } from '@/types/chat';

interface Question {
  id: string;
  text: string;
  options: ChatOption[];
}

interface QuestionSet {
  [concern: string]: {
    [ageGroup: string]: Question[];
  };
}

const getAgeAppropriateLanguage = (ageGroup: AgeGroup) => {
  switch (ageGroup) {
    case 'child':
      return { prefix: 'Hey there! ', style: 'simple' };
    case 'teen':
      return { prefix: '', style: 'casual' };
    case 'adult':
      return { prefix: '', style: 'professional' };
    case 'senior':
      return { prefix: '', style: 'respectful' };
    default:
      return { prefix: '', style: 'professional' };
  }
};

export const assessmentQuestions: QuestionSet = {
  anxiety: {
    child: [
      {
        id: 'anx-c-1',
        text: "When something makes you worried, how does your tummy feel?",
        options: [
          { label: "It feels okay 😊", value: "okay", weight: 1 },
          { label: "Sometimes it feels funny 😐", value: "sometimes", weight: 2 },
          { label: "It hurts or feels really weird 😟", value: "often", weight: 3 }
        ]
      },
      {
        id: 'anx-c-2',
        text: "Do you ever feel scared about things at school or with friends?",
        options: [
          { label: "Not really", value: "rarely", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "A lot of times", value: "often", weight: 3 }
        ]
      },
      {
        id: 'anx-c-3',
        text: "Is it hard to stop thinking about scary or worrying things?",
        options: [
          { label: "I can usually stop", value: "rarely", weight: 1 },
          { label: "Sometimes it's hard", value: "sometimes", weight: 2 },
          { label: "The thoughts keep coming back", value: "often", weight: 3 }
        ]
      }
    ],
    teen: [
      {
        id: 'anx-t-1',
        text: "How often do you feel nervous or on edge?",
        options: [
          { label: "Rarely or never", value: "rarely", weight: 1 },
          { label: "A few times a week", value: "sometimes", weight: 2 },
          { label: "Almost every day", value: "often", weight: 3 }
        ]
      },
      {
        id: 'anx-t-2',
        text: "Do worries ever stop you from doing things you want to do?",
        options: [
          { label: "Not really", value: "rarely", weight: 1 },
          { label: "Sometimes they hold me back", value: "sometimes", weight: 2 },
          { label: "Often, I avoid things because of worry", value: "often", weight: 3 }
        ]
      },
      {
        id: 'anx-t-3',
        text: "How's your sleep when you're anxious?",
        options: [
          { label: "I sleep fine", value: "good", weight: 1 },
          { label: "It takes a while to fall asleep", value: "fair", weight: 2 },
          { label: "I have trouble sleeping most nights", value: "poor", weight: 3 }
        ]
      },
      {
        id: 'anx-t-4',
        text: "Do you experience physical symptoms like racing heart or sweating when anxious?",
        options: [
          { label: "Rarely", value: "rarely", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Frequently", value: "often", weight: 3 }
        ]
      }
    ],
    adult: [
      {
        id: 'anx-a-1',
        text: "Over the past two weeks, how often have you felt nervous, anxious, or on edge?",
        options: [
          { label: "Not at all", value: "not-at-all", weight: 0 },
          { label: "Several days", value: "several-days", weight: 1 },
          { label: "More than half the days", value: "more-than-half", weight: 2 },
          { label: "Nearly every day", value: "nearly-every-day", weight: 3 }
        ]
      },
      {
        id: 'anx-a-2',
        text: "How often do you find it difficult to stop or control worrying?",
        options: [
          { label: "Not at all", value: "not-at-all", weight: 0 },
          { label: "Several days", value: "several-days", weight: 1 },
          { label: "More than half the days", value: "more-than-half", weight: 2 },
          { label: "Nearly every day", value: "nearly-every-day", weight: 3 }
        ]
      },
      {
        id: 'anx-a-3',
        text: "Does anxiety impact your work, relationships, or daily activities?",
        options: [
          { label: "Not at all", value: "not-at-all", weight: 0 },
          { label: "Slightly", value: "slightly", weight: 1 },
          { label: "Moderately", value: "moderately", weight: 2 },
          { label: "Severely", value: "severely", weight: 3 }
        ]
      },
      {
        id: 'anx-a-4',
        text: "How often do you experience physical symptoms of anxiety (rapid heartbeat, trembling, sweating)?",
        options: [
          { label: "Rarely or never", value: "rarely", weight: 0 },
          { label: "Occasionally", value: "occasionally", weight: 1 },
          { label: "Frequently", value: "frequently", weight: 2 },
          { label: "Almost constantly", value: "constantly", weight: 3 }
        ]
      }
    ],
    senior: [
      {
        id: 'anx-s-1',
        text: "How often do you find yourself worrying about things?",
        options: [
          { label: "Rarely", value: "rarely", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Often", value: "often", weight: 3 }
        ]
      },
      {
        id: 'anx-s-2',
        text: "Does worry or anxiety affect your sleep?",
        options: [
          { label: "No, I sleep well", value: "good", weight: 1 },
          { label: "Sometimes it does", value: "sometimes", weight: 2 },
          { label: "Yes, regularly", value: "often", weight: 3 }
        ]
      },
      {
        id: 'anx-s-3',
        text: "Do you feel anxious about health, family, or the future?",
        options: [
          { label: "Occasionally, but manageable", value: "manageable", weight: 1 },
          { label: "Fairly often", value: "often", weight: 2 },
          { label: "Most of the time", value: "most-time", weight: 3 }
        ]
      }
    ]
  },
  stress: {
    child: [
      {
        id: 'str-c-1',
        text: "Do you sometimes feel like you have too much homework or too many things to do?",
        options: [
          { label: "Not really", value: "rarely", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Yes, a lot!", value: "often", weight: 3 }
        ]
      },
      {
        id: 'str-c-2',
        text: "When you feel stressed, do you have trouble having fun?",
        options: [
          { label: "I can still have fun", value: "good", weight: 1 },
          { label: "Sometimes it's hard", value: "fair", weight: 2 },
          { label: "Yes, I don't feel like playing", value: "poor", weight: 3 }
        ]
      }
    ],
    teen: [
      {
        id: 'str-t-1',
        text: "How often do you feel overwhelmed by school, activities, or responsibilities?",
        options: [
          { label: "Rarely", value: "rarely", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Often", value: "often", weight: 3 }
        ]
      },
      {
        id: 'str-t-2',
        text: "Does stress affect your mood or how you treat others?",
        options: [
          { label: "Not really", value: "rarely", weight: 1 },
          { label: "Sometimes I get irritable", value: "sometimes", weight: 2 },
          { label: "Yes, I snap at people often", value: "often", weight: 3 }
        ]
      },
      {
        id: 'str-t-3',
        text: "How well do you cope with pressure?",
        options: [
          { label: "I handle it well", value: "good", weight: 1 },
          { label: "It's challenging but manageable", value: "fair", weight: 2 },
          { label: "I feel crushed by pressure", value: "poor", weight: 3 }
        ]
      }
    ],
    adult: [
      {
        id: 'str-a-1',
        text: "In the past month, how often have you felt unable to control important things in your life?",
        options: [
          { label: "Never", value: "never", weight: 0 },
          { label: "Almost never", value: "almost-never", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Fairly often", value: "fairly-often", weight: 3 },
          { label: "Very often", value: "very-often", weight: 4 }
        ]
      },
      {
        id: 'str-a-2',
        text: "How often do you feel that difficulties are piling up so high that you cannot overcome them?",
        options: [
          { label: "Never", value: "never", weight: 0 },
          { label: "Almost never", value: "almost-never", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Fairly often", value: "fairly-often", weight: 3 }
        ]
      },
      {
        id: 'str-a-3',
        text: "How is stress affecting your physical health (headaches, muscle tension, fatigue)?",
        options: [
          { label: "No physical effects", value: "none", weight: 0 },
          { label: "Minor effects", value: "minor", weight: 1 },
          { label: "Moderate effects", value: "moderate", weight: 2 },
          { label: "Significant effects", value: "significant", weight: 3 }
        ]
      }
    ],
    senior: [
      {
        id: 'str-s-1',
        text: "Do you feel stressed about daily tasks or responsibilities?",
        options: [
          { label: "Rarely", value: "rarely", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Often", value: "often", weight: 3 }
        ]
      },
      {
        id: 'str-s-2',
        text: "Has stress affected your enjoyment of activities you usually like?",
        options: [
          { label: "No, I still enjoy things", value: "good", weight: 1 },
          { label: "Somewhat", value: "fair", weight: 2 },
          { label: "Yes, significantly", value: "poor", weight: 3 }
        ]
      }
    ]
  },
  depression: {
    child: [
      {
        id: 'dep-c-1',
        text: "Do you sometimes feel really sad and don't know why?",
        options: [
          { label: "Not really", value: "rarely", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Yes, a lot", value: "often", weight: 3 }
        ]
      },
      {
        id: 'dep-c-2',
        text: "Do you still like playing with your toys and friends?",
        options: [
          { label: "Yes, I love playing!", value: "good", weight: 1 },
          { label: "Sometimes I don't feel like it", value: "fair", weight: 2 },
          { label: "I don't want to play anymore", value: "poor", weight: 3 }
        ]
      }
    ],
    teen: [
      {
        id: 'dep-t-1',
        text: "How often do you feel down, sad, or hopeless?",
        options: [
          { label: "Rarely", value: "rarely", weight: 1 },
          { label: "Some days", value: "sometimes", weight: 2 },
          { label: "Most days", value: "often", weight: 3 }
        ]
      },
      {
        id: 'dep-t-2',
        text: "Have you lost interest in things you used to enjoy?",
        options: [
          { label: "No, I still enjoy things", value: "good", weight: 1 },
          { label: "Some things aren't as fun", value: "fair", weight: 2 },
          { label: "Nothing feels enjoyable anymore", value: "poor", weight: 3 }
        ]
      },
      {
        id: 'dep-t-3',
        text: "How's your energy level been lately?",
        options: [
          { label: "Good, I have enough energy", value: "good", weight: 1 },
          { label: "Lower than usual", value: "fair", weight: 2 },
          { label: "I feel exhausted all the time", value: "poor", weight: 3 }
        ]
      }
    ],
    adult: [
      {
        id: 'dep-a-1',
        text: "Over the past two weeks, how often have you had little interest or pleasure in doing things?",
        options: [
          { label: "Not at all", value: "not-at-all", weight: 0 },
          { label: "Several days", value: "several-days", weight: 1 },
          { label: "More than half the days", value: "more-than-half", weight: 2 },
          { label: "Nearly every day", value: "nearly-every-day", weight: 3 }
        ]
      },
      {
        id: 'dep-a-2',
        text: "How often have you felt down, depressed, or hopeless?",
        options: [
          { label: "Not at all", value: "not-at-all", weight: 0 },
          { label: "Several days", value: "several-days", weight: 1 },
          { label: "More than half the days", value: "more-than-half", weight: 2 },
          { label: "Nearly every day", value: "nearly-every-day", weight: 3 }
        ]
      },
      {
        id: 'dep-a-3',
        text: "How have your sleep patterns been affected?",
        options: [
          { label: "Sleeping normally", value: "normal", weight: 0 },
          { label: "Some trouble sleeping or sleeping too much", value: "some", weight: 1 },
          { label: "Significant sleep problems", value: "significant", weight: 2 },
          { label: "Severe sleep disturbance", value: "severe", weight: 3 }
        ]
      },
      {
        id: 'dep-a-4',
        text: "How has your appetite or eating habits changed?",
        options: [
          { label: "No change", value: "normal", weight: 0 },
          { label: "Slight change", value: "slight", weight: 1 },
          { label: "Noticeable change", value: "noticeable", weight: 2 },
          { label: "Significant change", value: "significant", weight: 3 }
        ]
      }
    ],
    senior: [
      {
        id: 'dep-s-1',
        text: "How often do you feel sad or down?",
        options: [
          { label: "Rarely", value: "rarely", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Often", value: "often", weight: 3 }
        ]
      },
      {
        id: 'dep-s-2',
        text: "Have you withdrawn from activities or social connections?",
        options: [
          { label: "No, I stay connected", value: "good", weight: 1 },
          { label: "Somewhat", value: "fair", weight: 2 },
          { label: "Yes, significantly", value: "poor", weight: 3 }
        ]
      }
    ]
  },
  loneliness: {
    child: [
      {
        id: 'lon-c-1',
        text: "Do you have friends to play with at school?",
        options: [
          { label: "Yes, I have good friends!", value: "good", weight: 1 },
          { label: "A few friends", value: "fair", weight: 2 },
          { label: "I often play alone", value: "poor", weight: 3 }
        ]
      },
      {
        id: 'lon-c-2',
        text: "Do you feel like people understand you?",
        options: [
          { label: "Yes, my family and friends get me", value: "good", weight: 1 },
          { label: "Sometimes", value: "fair", weight: 2 },
          { label: "I feel like no one understands", value: "poor", weight: 3 }
        ]
      }
    ],
    teen: [
      {
        id: 'lon-t-1',
        text: "How often do you feel like you lack companionship?",
        options: [
          { label: "Hardly ever", value: "rarely", weight: 1 },
          { label: "Some of the time", value: "sometimes", weight: 2 },
          { label: "Often", value: "often", weight: 3 }
        ]
      },
      {
        id: 'lon-t-2',
        text: "Do you feel left out or isolated from your peers?",
        options: [
          { label: "Rarely", value: "rarely", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Often", value: "often", weight: 3 }
        ]
      },
      {
        id: 'lon-t-3',
        text: "Is there someone you can talk to about personal things?",
        options: [
          { label: "Yes, several people", value: "several", weight: 1 },
          { label: "One or two people", value: "few", weight: 2 },
          { label: "Not really anyone", value: "none", weight: 3 }
        ]
      }
    ],
    adult: [
      {
        id: 'lon-a-1',
        text: "How often do you feel that you lack companionship?",
        options: [
          { label: "Hardly ever", value: "hardly-ever", weight: 1 },
          { label: "Some of the time", value: "some-time", weight: 2 },
          { label: "Often", value: "often", weight: 3 }
        ]
      },
      {
        id: 'lon-a-2',
        text: "How often do you feel isolated from others?",
        options: [
          { label: "Hardly ever", value: "hardly-ever", weight: 1 },
          { label: "Some of the time", value: "some-time", weight: 2 },
          { label: "Often", value: "often", weight: 3 }
        ]
      },
      {
        id: 'lon-a-3',
        text: "Do you have meaningful relationships in your life?",
        options: [
          { label: "Yes, several", value: "several", weight: 1 },
          { label: "A few", value: "few", weight: 2 },
          { label: "Not many or none", value: "none", weight: 3 }
        ]
      }
    ],
    senior: [
      {
        id: 'lon-s-1',
        text: "How often do you feel lonely?",
        options: [
          { label: "Rarely", value: "rarely", weight: 1 },
          { label: "Sometimes", value: "sometimes", weight: 2 },
          { label: "Often", value: "often", weight: 3 }
        ]
      },
      {
        id: 'lon-s-2',
        text: "Do you have regular contact with family or friends?",
        options: [
          { label: "Yes, regularly", value: "regularly", weight: 1 },
          { label: "Occasionally", value: "occasionally", weight: 2 },
          { label: "Rarely", value: "rarely", weight: 3 }
        ]
      }
    ]
  }
};

// Default questions for concerns not specifically defined
export const defaultQuestions: { [ageGroup: string]: Question[] } = {
  child: [
    {
      id: 'def-c-1',
      text: "How are you feeling today?",
      options: [
        { label: "Happy! 😊", value: "happy", weight: 1 },
        { label: "Okay 😐", value: "okay", weight: 2 },
        { label: "Not so good 😢", value: "sad", weight: 3 }
      ]
    },
    {
      id: 'def-c-2',
      text: "Is there something that's been bothering you?",
      options: [
        { label: "Not really", value: "no", weight: 1 },
        { label: "A little bit", value: "little", weight: 2 },
        { label: "Yes, a lot", value: "lot", weight: 3 }
      ]
    }
  ],
  teen: [
    {
      id: 'def-t-1',
      text: "How would you rate your overall mood lately?",
      options: [
        { label: "Pretty good", value: "good", weight: 1 },
        { label: "Up and down", value: "mixed", weight: 2 },
        { label: "Not great", value: "poor", weight: 3 }
      ]
    },
    {
      id: 'def-t-2',
      text: "Is this affecting your daily life?",
      options: [
        { label: "Not really", value: "no", weight: 1 },
        { label: "Somewhat", value: "somewhat", weight: 2 },
        { label: "Significantly", value: "yes", weight: 3 }
      ]
    }
  ],
  adult: [
    {
      id: 'def-a-1',
      text: "How would you describe the intensity of what you're experiencing?",
      options: [
        { label: "Mild", value: "mild", weight: 1 },
        { label: "Moderate", value: "moderate", weight: 2 },
        { label: "Severe", value: "severe", weight: 3 }
      ]
    },
    {
      id: 'def-a-2',
      text: "How long have you been experiencing this?",
      options: [
        { label: "Less than 2 weeks", value: "short", weight: 1 },
        { label: "2-4 weeks", value: "medium", weight: 2 },
        { label: "More than a month", value: "long", weight: 3 }
      ]
    },
    {
      id: 'def-a-3',
      text: "Is this impacting your work, relationships, or daily activities?",
      options: [
        { label: "Not significantly", value: "no", weight: 1 },
        { label: "Somewhat", value: "somewhat", weight: 2 },
        { label: "Significantly", value: "yes", weight: 3 }
      ]
    }
  ],
  senior: [
    {
      id: 'def-s-1',
      text: "How has this been affecting your quality of life?",
      options: [
        { label: "Minimally", value: "minimal", weight: 1 },
        { label: "Moderately", value: "moderate", weight: 2 },
        { label: "Significantly", value: "significant", weight: 3 }
      ]
    },
    {
      id: 'def-s-2',
      text: "Have you discussed this with anyone?",
      options: [
        { label: "Yes, with family or doctor", value: "yes", weight: 1 },
        { label: "Planning to", value: "planning", weight: 2 },
        { label: "No, not yet", value: "no", weight: 3 }
      ]
    }
  ]
};

export const getQuestionsForUser = (concern: MentalHealthConcern, ageGroup: AgeGroup): Question[] => {
  const concernQuestions = assessmentQuestions[concern];
  if (concernQuestions && concernQuestions[ageGroup]) {
    return concernQuestions[ageGroup];
  }
  return defaultQuestions[ageGroup] || defaultQuestions.adult;
};
