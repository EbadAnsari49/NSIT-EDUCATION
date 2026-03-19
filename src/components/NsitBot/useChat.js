import { useState, useCallback } from 'react';
import { systemPrompt } from './constants';

export const useChat = () => {
  const [messages, setMessages] = useState([
    { role: 'system', content: systemPrompt },
    { role: 'assistant', content: "Hello 👋 I'm the NSIT Education Assistant. How can I help you today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (content) => {
    setMessages((prev) => [...prev, { role: 'user', content }]);
    setIsLoading(true);

    setTimeout(() => {
      let resp = 'I am here to help you with NSIT EDUCATION!';
      const lower = content.toLowerCase();

      if (lower.includes('certificat')) {
        resp = 'Yes, students receive a certificate after successfully completing their course. This certificate shows the skills and knowledge gained during the training';
      } else if (lower.includes('course')) {
        resp = 'We offer several educational programs such as web development and programming basics. Would you like more details?';
      } else if (lower.includes('admission')) {
        resp = 'You can apply for admission through our website by filling out the admission form. Our team will then contact you.';
      } else if (lower.includes('fee')) {
        resp = 'Course fees depend on the program. Please tell me which course you are interested in for specific details.';
      } else if (lower.includes('online') || lower.includes('offline')) {
        resp = 'We offer flexible learning options. Some classes are online, while others are offline. Let me know which course you prefer.';
      } else if (lower.includes('duration')) {
        resp = 'Course duration varies. Some take a few weeks, while others take a few months.';
      } else if (lower.includes('placement')) {
        resp = 'We focus on practical skills to prepare you for real-world careers and provide career guidance.';
      } else if (lower.includes('beginner')) {
        resp = 'Yes! Many of our courses are designed for beginners, and we guide you step-by-step.';
      } else if (lower.includes('bored') || lower.includes('motivation')) {
        const quotes = [
          "Believe in yourself and all that you are. You are stronger than you think!",
          "Education is the most powerful weapon which you can use to change the world.",
          "The expert in anything was once a beginner. Keep learning!"
        ];
        resp = "Don't feel bored! Remember: " + quotes[Math.floor(Math.random() * quotes.length)] + " 🌟";
      } else if (lower.includes('tip') || lower.includes('study')) {
        const tips = [
          "Take regular breaks! Use the Pomodoro technique (25 min study, 5 min break).",
          "Teach what you learn to others to understand it better.",
          "Stay hydrated for better brain focus!"
        ];
        resp = "Here is a study tip: " + tips[Math.floor(Math.random() * tips.length)] + " 📖";
      } else if (lower.includes('hello') || lower.includes('hi')) {
        resp = "Hello! I am the NSIT Education Assistant. How can I help you?";
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: resp }]);
      setIsLoading(false);
    }, 1200);
  }, []);

  return { messages, sendMessage, isLoading };
};