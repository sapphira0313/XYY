interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export function LoadingSpinner({ size = 'medium', className = '' }: LoadingSpinnerProps) {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };
  
  return (
    <div 
      className={`${sizeClasses[size]} animate-spin text-white ${className}`}
      role="status"
      aria-label="加载中"
    >
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <circle 
          cx="12" 
          cy="12" 
          r="10" 
          stroke="currentColor" 
          strokeWidth="4"
          strokeLinecap="round"
          className="opacity-25"
        />
        <path 
          d="M4 12a8 8 0 018-8" 
          stroke="currentColor" 
          strokeWidth="4"
          strokeLinecap="round"
          className="opacity-75"
        />
      </svg>
    </div>
  );
}

interface LoadingOverlayProps {
  isLoading: boolean;
  children: React.ReactNode;
}

export function LoadingOverlay({ isLoading, children }: LoadingOverlayProps) {
  if (!isLoading) return <>{children}</>;
  
  return (
    <div className="relative">
      {children}
      <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm flex items-center justify-center z-50">
        <LoadingSpinner size="large" />
      </div>
    </div>
  );
}

export function LoadingPage({ message = '加载中...' }: { message?: string }) {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center">
      <LoadingSpinner size="large" className="mb-4" />
      <p className="text-white text-lg">{message}</p>
    </div>
  );
}
