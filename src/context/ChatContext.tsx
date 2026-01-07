import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { 
  UserProfile, 
  Message, 
  AssessmentResult, 
  OnboardingStep, 
  ChatPhase,
  AgeGroup,
  MentalHealthConcern,
  Gender
} from '@/types/chat';
import { getQuestionsForUser } from '@/data/questions';

interface ChatState {
  userProfile: Partial<UserProfile>;
  messages: Message[];
  currentPhase: ChatPhase;
  onboardingStep: OnboardingStep;
  assessmentResult: AssessmentResult | null;
  currentQuestionIndex: number;
  assessmentResponses: { question: string; answer: string; weight: number }[];
  isTyping: boolean;
}

type ChatAction =
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_TYPING'; payload: boolean }
  | { type: 'UPDATE_PROFILE'; payload: Partial<UserProfile> }
  | { type: 'SET_ONBOARDING_STEP'; payload: OnboardingStep }
  | { type: 'SET_PHASE'; payload: ChatPhase }
  | { type: 'ADD_ASSESSMENT_RESPONSE'; payload: { question: string; answer: string; weight: number } }
  | { type: 'INCREMENT_QUESTION' }
  | { type: 'SET_ASSESSMENT_RESULT'; payload: AssessmentResult }
  | { type: 'RESET_CHAT' }
  | { type: 'LOAD_STATE'; payload: ChatState };

const getAgeGroup = (age: number): AgeGroup => {
  if (age < 13) return 'child';
  if (age < 18) return 'teen';
  if (age < 60) return 'adult';
  return 'senior';
};

const initialState: ChatState = {
  userProfile: {},
  messages: [],
  currentPhase: 'onboarding',
  onboardingStep: 'welcome',
  assessmentResult: null,
  currentQuestionIndex: 0,
  assessmentResponses: [],
  isTyping: false,
};

const chatReducer = (state: ChatState, action: ChatAction): ChatState => {
  switch (action.type) {
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SET_TYPING':
      return { ...state, isTyping: action.payload };
    case 'UPDATE_PROFILE':
      const updatedProfile = { ...state.userProfile, ...action.payload };
      if (action.payload.age) {
        updatedProfile.ageGroup = getAgeGroup(action.payload.age);
      }
      return { ...state, userProfile: updatedProfile };
    case 'SET_ONBOARDING_STEP':
      return { ...state, onboardingStep: action.payload };
    case 'SET_PHASE':
      return { ...state, currentPhase: action.payload };
    case 'ADD_ASSESSMENT_RESPONSE':
      return { 
        ...state, 
        assessmentResponses: [...state.assessmentResponses, action.payload] 
      };
    case 'INCREMENT_QUESTION':
      return { ...state, currentQuestionIndex: state.currentQuestionIndex + 1 };
    case 'SET_ASSESSMENT_RESULT':
      return { ...state, assessmentResult: action.payload };
    case 'RESET_CHAT':
      localStorage.removeItem('mindful-chat-state');
      return initialState;
    case 'LOAD_STATE':
      return action.payload;
    default:
      return state;
  }
};

interface ChatContextType {
  state: ChatState;
  dispatch: React.Dispatch<ChatAction>;
  sendUserMessage: (content: string) => void;
  selectOption: (value: string, label: string) => void;
  getQuestions: () => ReturnType<typeof getQuestionsForUser>;
  resetChat: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('mindful-chat-state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Convert date strings back to Date objects
        parsed.messages = parsed.messages.map((m: any) => ({
          ...m,
          timestamp: new Date(m.timestamp)
        }));
        dispatch({ type: 'LOAD_STATE', payload: parsed });
      } catch (e) {
        console.error('Failed to load saved state');
      }
    }
  }, []);

  // Save to localStorage on state change
  useEffect(() => {
    if (state.messages.length > 0 || state.userProfile.name) {
      localStorage.setItem('mindful-chat-state', JSON.stringify(state));
    }
  }, [state]);

  const createMessage = (
    type: 'bot' | 'user',
    content: string,
    options?: Message['options'],
    inputType?: Message['inputType']
  ): Message => ({
    id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    type,
    content,
    timestamp: new Date(),
    options,
    inputType
  });

  const addBotMessage = (content: string, options?: Message['options'], inputType?: Message['inputType']) => {
    dispatch({ type: 'SET_TYPING', payload: true });
    
    setTimeout(() => {
      dispatch({ type: 'SET_TYPING', payload: false });
      dispatch({ 
        type: 'ADD_MESSAGE', 
        payload: createMessage('bot', content, options, inputType)
      });
    }, 800 + Math.random() * 500);
  };

  const sendUserMessage = (content: string) => {
    dispatch({ 
      type: 'ADD_MESSAGE', 
      payload: createMessage('user', content)
    });

    // Handle based on current phase and step
    if (state.currentPhase === 'onboarding') {
      handleOnboarding(content);
    }
  };

  const selectOption = (value: string, label: string) => {
    dispatch({ 
      type: 'ADD_MESSAGE', 
      payload: createMessage('user', label)
    });

    if (state.currentPhase === 'onboarding') {
      handleOnboardingOption(value, label);
    } else if (state.currentPhase === 'assessment') {
      handleAssessmentOption(value, label);
    }
  };

  const handleOnboarding = (content: string) => {
    switch (state.onboardingStep) {
      case 'name':
        dispatch({ type: 'UPDATE_PROFILE', payload: { name: content } });
        dispatch({ type: 'SET_ONBOARDING_STEP', payload: 'age' });
        addBotMessage(
          `It's lovely to meet you, ${content}! 🌸\n\nTo provide you with the most helpful support, could you share your age?`,
          undefined,
          'number'
        );
        break;
      case 'age':
        const age = parseInt(content);
        if (isNaN(age) || age < 1 || age > 120) {
          addBotMessage("I'd like to understand you better. Could you please enter a valid age?", undefined, 'number');
          return;
        }
        dispatch({ type: 'UPDATE_PROFILE', payload: { age } });
        dispatch({ type: 'SET_ONBOARDING_STEP', payload: 'gender' });
        addBotMessage(
          "Thank you for sharing. 💚\n\nHow would you like me to refer to you?",
          [
            { label: "Male", value: "male" },
            { label: "Female", value: "female" },
            { label: "Other", value: "other" },
            { label: "Prefer not to say", value: "prefer-not-to-say" }
          ],
          'options'
        );
        break;
    }
  };

  const handleOnboardingOption = (value: string, label: string) => {
    switch (state.onboardingStep) {
      case 'gender':
        dispatch({ type: 'UPDATE_PROFILE', payload: { gender: value as Gender } });
        dispatch({ type: 'SET_ONBOARDING_STEP', payload: 'concern' });
        addBotMessage(
          "I appreciate you sharing that with me. 🙏\n\nNow, what's been on your mind lately? What would you like support with?",
          [
            { label: "😰 Stress", value: "stress" },
            { label: "😟 Anxiety", value: "anxiety" },
            { label: "😢 Depression", value: "depression" },
            { label: "🤔 Overthinking", value: "overthinking" },
            { label: "😔 Loneliness", value: "loneliness" },
            { label: "😤 Anger issues", value: "anger" },
            { label: "😴 Sleep problems", value: "sleep" },
            { label: "😬 Social anxiety", value: "social-anxiety" },
            { label: "💭 Other", value: "other" }
          ],
          'options'
        );
        break;
      case 'concern':
        dispatch({ type: 'UPDATE_PROFILE', payload: { concern: value as MentalHealthConcern } });
        if (value === 'other') {
          addBotMessage(
            "I understand. Could you tell me a bit more about what you're experiencing?",
            undefined,
            'text'
          );
        } else {
          dispatch({ type: 'SET_ONBOARDING_STEP', payload: 'complete' });
          setTimeout(() => startAssessment(value as MentalHealthConcern), 100);
        }
        break;
    }
  };

  const startAssessment = (concern: MentalHealthConcern) => {
    const profile = state.userProfile as UserProfile;
    const ageGroup = profile.ageGroup || 'adult';
    
    dispatch({ type: 'SET_PHASE', payload: 'assessment' });
    
    const concernLabels: Record<MentalHealthConcern, string> = {
      stress: 'stress',
      anxiety: 'anxiety',
      depression: 'low mood',
      overthinking: 'overthinking',
      loneliness: 'loneliness',
      anger: 'managing anger',
      sleep: 'sleep difficulties',
      'social-anxiety': 'social situations',
      other: 'what you\'re going through'
    };

    addBotMessage(
      `Thank you for trusting me with this, ${profile.name}. 💚\n\nI'd like to understand more about your experience with ${concernLabels[concern]}. I'll ask you a few questions—please answer honestly. There are no right or wrong answers.\n\nRemember: This is a safe space, and your responses stay private.`,
    );

    setTimeout(() => {
      askNextQuestion(concern, ageGroup, 0);
    }, 2000);
  };

  const askNextQuestion = (concern: MentalHealthConcern, ageGroup: AgeGroup, index: number) => {
    const questions = getQuestionsForUser(concern, ageGroup);
    
    if (index < questions.length) {
      const q = questions[index];
      addBotMessage(q.text, q.options, 'options');
    } else {
      // Calculate and show results
      calculateResults();
    }
  };

  const handleAssessmentOption = (value: string, label: string) => {
    const profile = state.userProfile as UserProfile;
    const concern = profile.concern || 'other';
    const ageGroup = profile.ageGroup || 'adult';
    const questions = getQuestionsForUser(concern, ageGroup);
    
    const currentQ = questions[state.currentQuestionIndex];
    const selectedOption = currentQ?.options.find(o => o.value === value);
    const weight = selectedOption?.weight || 2;

    dispatch({ 
      type: 'ADD_ASSESSMENT_RESPONSE', 
      payload: { question: currentQ.text, answer: label, weight }
    });
    dispatch({ type: 'INCREMENT_QUESTION' });

    setTimeout(() => {
      askNextQuestion(concern, ageGroup, state.currentQuestionIndex + 1);
    }, 500);
  };

  const calculateResults = () => {
    const responses = state.assessmentResponses;
    const totalWeight = responses.reduce((sum, r) => sum + r.weight, 0);
    const maxPossible = responses.length * 3; // Max weight per question is 3
    const percentage = (totalWeight / maxPossible) * 100;

    let level: 'mild' | 'moderate' | 'high';
    if (percentage <= 40) {
      level = 'mild';
    } else if (percentage <= 70) {
      level = 'moderate';
    } else {
      level = 'high';
    }

    const result: AssessmentResult = {
      score: Math.round(percentage),
      level,
      responses
    };

    dispatch({ type: 'SET_ASSESSMENT_RESULT', payload: result });
    dispatch({ type: 'SET_PHASE', payload: 'results' });

    showResults(result);
  };

  const showResults = (result: AssessmentResult) => {
    const profile = state.userProfile as UserProfile;
    const name = profile.name || 'Friend';

    let message = '';
    
    switch (result.level) {
      case 'mild':
        message = `Thank you for sharing with me, ${name}. 🌱\n\nBased on our conversation, it seems like you're experiencing **mild emotional distress**. This is completely normal—life has its ups and downs.\n\nI have some gentle suggestions that might help you maintain your wellbeing.`;
        break;
      case 'moderate':
        message = `I appreciate your openness, ${name}. 💛\n\nFrom what you've shared, you appear to be experiencing **moderate emotional stress**. What you're feeling is valid, and it's okay to not be okay sometimes.\n\nI have some helpful techniques that may support you through this.`;
        break;
      case 'high':
        message = `Thank you for trusting me with something so personal, ${name}. 🧡\n\nBased on our conversation, it seems you may be experiencing **significant emotional distress**. Please know that what you're feeling matters, and seeking support is a sign of strength, not weakness.\n\n**I strongly encourage you to reach out to a mental health professional** who can provide the personalized care you deserve.\n\nIn the meantime, here are some coping strategies that may help.`;
        break;
    }

    addBotMessage(message);

    setTimeout(() => {
      dispatch({ type: 'SET_PHASE', payload: 'recommendations' });
    }, 2000);
  };

  const getQuestions = () => {
    const profile = state.userProfile as UserProfile;
    return getQuestionsForUser(
      profile.concern || 'other',
      profile.ageGroup || 'adult'
    );
  };

  const resetChat = () => {
    dispatch({ type: 'RESET_CHAT' });
  };

  return (
    <ChatContext.Provider value={{ 
      state, 
      dispatch, 
      sendUserMessage, 
      selectOption,
      getQuestions,
      resetChat
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
