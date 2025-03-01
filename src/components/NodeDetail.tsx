import React from 'react';
import { Node, Link } from '../types';
import { X, User, Building, MapPin, Calendar, HelpCircle } from 'lucide-react';
import { getCategoryColor } from '../utils/colorUtils';

interface NodeDetailProps {
  node: Node;
  links: Link[];
  nodes: Node[];
  onClose: () => void;
  onNodeSelect: (node: Node) => void;
}

const NodeDetail: React.FC<NodeDetailProps> = ({ 
  node, 
  links, 
  nodes, 
  onClose,
  onNodeSelect
}) => {
  // Find all links connected to this node
  const nodeLinks = links.filter(link => 
    link.source === node.id || link.target === node.id
  );

  // Get connected nodes
  const connectedNodes = nodeLinks.map(link => {
    const connectedId = link.source === node.id ? link.target : link.source;
    const connectedNode = nodes.find(n => n.id === connectedId);
    return {
      node: connectedNode,
      relationship: link.type,
      description: link.description,
      isSource: link.source === node.id
    };
  }).filter(item => item.node !== undefined);

  const getNodeTypeIcon = (type: string) => {
    switch (type) {
      case 'Person':
        return <User size={16} />;
      case 'Organization':
        return <Building size={16} />;
      case 'Place':
        return <MapPin size={16} />;
      case 'Event':
        return <Calendar size={16} />;
      default:
        return <HelpCircle size={16} />;
    }
  };

  return (
    <div className="fixed right-4 bottom-4 w-80 bg-white rounded-lg shadow-lg z-20 overflow-hidden">
      <div 
        className="p-4 flex justify-between items-center"
        style={{ backgroundColor: getCategoryColor(node.category) }}
      >
        <h3 className="text-lg font-bold text-white">{node.name}</h3>
        <button 
          onClick={onClose}
          className="text-white hover:bg-white/20 rounded-full p-1"
        >
          <X size={18} />
        </button>
      </div>
      
      <div className="p-4">
        <div className="flex items-center mb-4">
          <div className="flex items-center mr-4">
            <span className="mr-1">{getNodeTypeIcon(node.type)}</span>
            <span className="text-sm">{node.type}</span>
          </div>
          <span className="text-sm px-2 py-1 bg-gray-100 rounded-full">{node.category}</span>
        </div>
        
        {node.imageUrl && (
          <div className="mb-4">
            <img 
              src={node.imageUrl} 
              alt={node.name} 
              className="w-full h-32 object-cover rounded-md"
            />
          </div>
        )}
        
        {node.description && (
          <p className="text-sm text-gray-700 mb-4">{node.description}</p>
        )}
        
        {connectedNodes.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2">Connections</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {connectedNodes.map(({ node: connectedNode, relationship, description, isSource }) => (
                connectedNode && (
                  <div 
                    key={connectedNode.id}
                    className="p-2 bg-gray-50 rounded cursor-pointer hover:bg-gray-100"
                    onClick={() => onNodeSelect(connectedNode)}
                  >
                    <div className="flex justify-between">
                      <span className="font-medium">{connectedNode.name}</span>
                      <span className="text-xs bg-gray-200 px-1 rounded">{relationship}</span>
                    </div>
                    {description && (
                      <div className="text-xs text-gray-500 mt-1">
                        {isSource ? 'To' : 'From'}: {description}
                      </div>
                    )}
                  </div>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NodeDetail;