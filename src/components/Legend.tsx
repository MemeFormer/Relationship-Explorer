import React, { useState } from 'react';
import { Category, RelationshipType } from '../types';
import { categoryColors, relationshipTypeColors } from '../utils/colorUtils';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const Legend: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="absolute left-4 bottom-4 bg-white rounded-lg shadow-lg z-10 overflow-hidden">
      <div 
        className="p-2 flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center">
          <HelpCircle size={16} className="mr-2" />
          <span className="font-medium">Legend</span>
        </div>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </div>
      
      {isOpen && (
        <div className="p-3 border-t border-gray-200">
          <div className="mb-3">
            <h4 className="text-sm font-semibold mb-1">Categories</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(Category).map(category => (
                <div key={category} className="flex items-center">
                  <span 
                    className="inline-block w-3 h-3 mr-2 rounded-full" 
                    style={{ backgroundColor: categoryColors[category] }}
                  />
                  <span className="text-xs">{category}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold mb-1">Relationships</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.values(RelationshipType).map(type => (
                <div key={type} className="flex items-center">
                  <span 
                    className="inline-block w-3 h-3 mr-2 rounded-full" 
                    style={{ backgroundColor: relationshipTypeColors[type] }}
                  />
                  <span className="text-xs">{type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Legend;