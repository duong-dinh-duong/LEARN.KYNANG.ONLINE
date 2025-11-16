'use client';

interface AIToolButtonProps {
  name: string;
  icon: string;
  description: string;
  color: string;
  isActive: boolean;
  onClick: () => void;
}

export default function AIToolButton({ 
  name, 
  icon, 
  description, 
  color, 
  isActive, 
  onClick 
}: AIToolButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        p-3 rounded-lg border-2 transition-all duration-200 text-left hover:scale-105
        ${isActive 
          ? 'border-teal-500 bg-teal-50 shadow-md' 
          : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
        }
      `}
    >
      <div className="flex items-start gap-3">
        <div className={`
          w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
          ${isActive ? 'bg-teal-500' : color}
        `}>
          <i className={`${icon} text-white text-lg`}></i>
        </div>
        <div className="min-w-0 flex-1">
          <h4 className={`
            font-medium mb-1 whitespace-nowrap
            ${isActive ? 'text-teal-900' : 'text-gray-900'}
          `}>
            {name}
          </h4>
          <p className={`
            text-xs leading-tight
            ${isActive ? 'text-teal-700' : 'text-gray-600'}
          `}>
            {description}
          </p>
        </div>
      </div>
      
      {isActive && (
        <div className="mt-2 flex items-center gap-1 text-teal-600">
          <i className="ri-check-line text-sm"></i>
          <span className="text-xs font-medium">Đang hoạt động</span>
        </div>
      )}
    </button>
  );
}