import { Link } from 'react-router';
import { trackEvent } from '../utils/analytics';
import { ReactNode } from 'react';

interface TrackedLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  eventName?: string;
  eventData?: Record<string, any>;
}

export function TrackedLink({ 
  to, 
  children, 
  className, 
  eventName = 'link_click',
  eventData = {}
}: TrackedLinkProps) {
  const handleClick = () => {
    trackEvent(eventName, {
      destination: to,
      linkText: typeof children === 'string' ? children : 'link',
      ...eventData,
    });
  };

  return (
    <Link to={to} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}

interface TrackedButtonProps {
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  eventName: string;
  eventData?: Record<string, any>;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export function TrackedButton({
  onClick,
  children,
  className,
  eventName,
  eventData = {},
  type = 'button',
  disabled = false,
}: TrackedButtonProps) {
  const handleClick = () => {
    trackEvent(eventName, {
      buttonText: typeof children === 'string' ? children : 'button',
      ...eventData,
    });
    
    if (onClick) {
      onClick();
    }
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      className={className}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
