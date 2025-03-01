import React from 'react';
import { Filter, Network } from 'lucide-react';
import SearchBar from './SearchBar';
import { Node } from '../types';

interface HeaderProps {
  nodes: Node[];
  onSearch: (term: string) => void;
  onNodeSelect: (node: Node) => void;
  onToggleFilters: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  nodes, 
  onSearch, 
  onNodeSelect,
  onToggleFilters
}) => {
  return (
    <header className="bg-white shadow-sm py-3 px-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center">
          <Network size={24} className="text-blue-600 mr-2" />
          <h1 className="text-xl font-bold">Relationship Explorer</h1>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <SearchBar 
            nodes={nodes} 
            onSearch={onSearch} 
            onNodeSelect={onNodeSelect} 
          />
          
          <button 
            onClick={onToggleFilters}
            className="p-2 bg-gray-100 rounded-md hover:bg-gray-200 flex items-center"
            title="Toggle filters"
          >
            <Filter size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;