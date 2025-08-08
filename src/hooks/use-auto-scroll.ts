
import * as React from 'react';

interface UseAutoScrollOptions {
  smooth?: boolean;
  content: React.ReactNode;
}

export const useAutoScroll = ({
  smooth = false,
  content,
}: UseAutoScrollOptions) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = React.useState(true);
  const [autoScrollEnabled, setAutoScrollEnabled] = React.useState(true);

  const scrollToBottom = React.useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: smooth ? 'smooth' : 'auto',
      });
      setAutoScrollEnabled(true);
    }
  }, [smooth]);

  React.useEffect(() => {
    if (autoScrollEnabled) {
      scrollToBottom();
    }
  }, [content, autoScrollEnabled, scrollToBottom]);

  React.useEffect(() => {
    const scrollElement = scrollRef.current;
    if (!scrollElement) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = scrollElement;
      const atBottom = scrollHeight - scrollTop - clientHeight < 10;
      setIsAtBottom(atBottom);
      if (atBottom) {
        setAutoScrollEnabled(true);
      }
    };

    scrollElement.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      scrollElement.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const disableAutoScroll = React.useCallback(() => {
    setAutoScrollEnabled(false);
  }, []);

  return {
    scrollRef,
    isAtBottom,
    autoScrollEnabled,
    scrollToBottom,
    disableAutoScroll,
  };
};
