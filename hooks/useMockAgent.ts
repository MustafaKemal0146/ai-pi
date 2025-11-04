import { useState, useEffect, useRef, useCallback } from 'react';
import type { Article, AgentStatus } from '../types';
import { mockArticles } from '../data/mockData';

export const useMockAgent = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [status, setStatus] = useState<AgentStatus>('paused');
  const intervalRef = useRef<number | null>(null);
  const articleIndexRef = useRef(0);

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = window.setInterval(() => {
        const nextArticle = mockArticles[articleIndexRef.current];
        
        // Create a new article object with a current timestamp and unique ID for the simulation
        const newArticleWithCurrentTimestamp = {
            ...nextArticle,
            id: Date.now() + Math.random(), // Unique ID for React list key
            created_at: new Date().toISOString(),
        };

        setArticles(prev => [newArticleWithCurrentTimestamp, ...prev]);

        // Loop back to the beginning when the end of the mock data is reached
        articleIndexRef.current = (articleIndexRef.current + 1) % mockArticles.length;

      }, 2000); // Add a new article every 2 seconds
    } else {
      stopInterval();
    }

    return () => {
      stopInterval();
    };
  }, [status, stopInterval]);

  const startAgent = () => {
    setStatus('running');
  };

  const pauseAgent = () => {
    setStatus('paused');
  };

  const resetAgent = () => {
    setStatus('paused');
    setArticles([]);
    articleIndexRef.current = 0;
  };

  return { articles, status, startAgent, pauseAgent, resetAgent };
};