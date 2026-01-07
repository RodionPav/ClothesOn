import React from 'react';
import './MainButton.scss';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  isLoading?: boolean;
  ariaLabel?: string;
  className?: string;
}

const MainButton: React.FC<ButtonProps> = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  isLoading = false,
  ariaLabel,
  className = '',
}) => {
  const classNames = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    disabled ? 'is-disabled' : '',
    isLoading ? 'is-loading' : '',
    className,
  ]
    .join(' ')
    .trim();

  return (
    <button
      className={classNames}
      onClick={onClick}
      type={type}
      disabled={disabled || isLoading}
      aria-label={ariaLabel || typeof children === 'string' ? (children as string) : 'кнопка'}
    >
      {isLoading ? 'Loading...' : children}
    </button>
  );
};

export default MainButton;