import React from 'react';
import { ZoomIn, ZoomOut, Move } from 'lucide-react';
import ShareLink from './ShareLink';

interface ControlsProps {
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  selectedNodeId: string | null;
}

const Controls: React.FC<ControlsProps> = ({ 
  onZoomIn, 
  onZoomOut, 
  onReset,
  selectedNodeId
}) => {
  return (
    <div className="absolute right-4 top-20 flex flex-col gap-2">
      <button
        onClick={onZoomIn}
        className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
        title="Zoom in"
      >
        <ZoomIn size={20} />
      </button>
      
      <button
        onClick={onZoomOut}
        className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
        title="Zoom out"
      >
        <ZoomOut size={20} />
      </button>
      
      <button
        onClick={onReset}
        className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
        title="Reset view"
      >
        <Move size={20} />
      </button>
      
      <div className="mt-2">
        <ShareLink selectedNodeId={selectedNodeId} />
      </div>
    </div>
  );
};

export default Controls;