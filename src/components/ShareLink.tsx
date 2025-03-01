import React, { useState } from 'react';
import { Share2, Check, Copy } from 'lucide-react';

interface ShareLinkProps {
  selectedNodeId: string | null;
}

const ShareLink: React.FC<ShareLinkProps> = ({ selectedNodeId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateShareableLink = () => {
    const url = new URL(window.location.href);
    
    // Clear existing node parameter
    url.searchParams.delete('node');
    
    // Add node parameter if a node is selected
    if (selectedNodeId) {
      url.searchParams.set('node', selectedNodeId);
    }
    
    return url.toString();
  };

  const handleCopy = async () => {
    const link = generateShareableLink();
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
        title="Share this view"
      >
        <Share2 size={20} />
      </button>

      {isOpen && (
        <div className="absolute bottom-12 right-0 w-72 bg-white rounded-lg shadow-lg p-3 z-10">
          <div className="text-sm font-medium mb-2">Share this view</div>
          <div className="flex">
            <input
              type="text"
              value={generateShareableLink()}
              readOnly
              className="flex-1 p-2 text-sm border border-gray-300 rounded-l-md focus:outline-none"
            />
            <button
              onClick={handleCopy}
              className="px-3 bg-blue-500 text-white rounded-r-md hover:bg-blue-600 flex items-center justify-center"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShareLink;