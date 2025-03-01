import React from 'react';
import { Category, NodeType, RelationshipType, FilterState } from '../types';
import { categoryColors, relationshipTypeColors } from '../utils/colorUtils';
import { Filter, X } from 'lucide-react';

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (newFilters: FilterState) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFilterChange,
  isOpen,
  onToggle,
}) => {
  const handleCategoryChange = (category: Category) => {
    onFilterChange({
      ...filters,
      categories: {
        ...filters.categories,
        [category]: !filters.categories[category],
      },
    });
  };

  const handleNodeTypeChange = (type: NodeType) => {
    onFilterChange({
      ...filters,
      nodeTypes: {
        ...filters.nodeTypes,
        [type]: !filters.nodeTypes[type],
      },
    });
  };

  const handleRelationshipTypeChange = (type: RelationshipType) => {
    onFilterChange({
      ...filters,
      relationshipTypes: {
        ...filters.relationshipTypes,
        [type]: !filters.relationshipTypes[type],
      },
    });
  };

  const selectAll = (filterType: 'categories' | 'nodeTypes' | 'relationshipTypes') => {
    const newFilters = { ...filters };
    
    if (filterType === 'categories') {
      Object.keys(filters.categories).forEach(key => {
        newFilters.categories[key as Category] = true;
      });
    } else if (filterType === 'nodeTypes') {
      Object.keys(filters.nodeTypes).forEach(key => {
        newFilters.nodeTypes[key as NodeType] = true;
      });
    } else if (filterType === 'relationshipTypes') {
      Object.keys(filters.relationshipTypes).forEach(key => {
        newFilters.relationshipTypes[key as RelationshipType] = true;
      });
    }
    
    onFilterChange(newFilters);
  };

  const clearAll = (filterType: 'categories' | 'nodeTypes' | 'relationshipTypes') => {
    const newFilters = { ...filters };
    
    if (filterType === 'categories') {
      Object.keys(filters.categories).forEach(key => {
        newFilters.categories[key as Category] = false;
      });
    } else if (filterType === 'nodeTypes') {
      Object.keys(filters.nodeTypes).forEach(key => {
        newFilters.nodeTypes[key as NodeType] = false;
      });
    } else if (filterType === 'relationshipTypes') {
      Object.keys(filters.relationshipTypes).forEach(key => {
        newFilters.relationshipTypes[key as RelationshipType] = false;
      });
    }
    
    onFilterChange(newFilters);
  };

  return (
    <div className={`fixed top-0 right-0 h-full bg-white shadow-lg transition-all duration-300 z-10 ${isOpen ? 'w-64' : 'w-0'} overflow-hidden`}>
      <div className="p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Filters</h2>
          <button 
            onClick={onToggle}
            className="p-1 rounded-full hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">Categories</h3>
            <div className="flex space-x-2">
              <button 
                onClick={() => selectAll('categories')}
                className="text-xs text-blue-600 hover:underline"
              >
                All
              </button>
              <button 
                onClick={() => clearAll('categories')}
                className="text-xs text-blue-600 hover:underline"
              >
                None
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {Object.values(Category).map(category => (
              <div key={category} className="flex items-center">
                <input
                  type="checkbox"
                  id={`category-${category}`}
                  checked={filters.categories[category]}
                  onChange={() => handleCategoryChange(category)}
                  className="mr-2"
                />
                <label htmlFor={`category-${category}`} className="flex items-center text-sm">
                  <span 
                    className="inline-block w-3 h-3 mr-2 rounded-full" 
                    style={{ backgroundColor: categoryColors[category] }}
                  />
                  {category}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Node Types */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">Node Types</h3>
            <div className="flex space-x-2">
              <button 
                onClick={() => selectAll('nodeTypes')}
                className="text-xs text-blue-600 hover:underline"
              >
                All
              </button>
              <button 
                onClick={() => clearAll('nodeTypes')}
                className="text-xs text-blue-600 hover:underline"
              >
                None
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {Object.values(NodeType).map(type => (
              <div key={type} className="flex items-center">
                <input
                  type="checkbox"
                  id={`nodetype-${type}`}
                  checked={filters.nodeTypes[type]}
                  onChange={() => handleNodeTypeChange(type)}
                  className="mr-2"
                />
                <label htmlFor={`nodetype-${type}`} className="text-sm">
                  {type}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Relationship Types */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">Relationship Types</h3>
            <div className="flex space-x-2">
              <button 
                onClick={() => selectAll('relationshipTypes')}
                className="text-xs text-blue-600 hover:underline"
              >
                All
              </button>
              <button 
                onClick={() => clearAll('relationshipTypes')}
                className="text-xs text-blue-600 hover:underline"
              >
                None
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {Object.values(RelationshipType).map(type => (
              <div key={type} className="flex items-center">
                <input
                  type="checkbox"
                  id={`relationshiptype-${type}`}
                  checked={filters.relationshipTypes[type]}
                  onChange={() => handleRelationshipTypeChange(type)}
                  className="mr-2"
                />
                <label htmlFor={`relationshiptype-${type}`} className="flex items-center text-sm">
                  <span 
                    className="inline-block w-3 h-3 mr-2 rounded-full" 
                    style={{ backgroundColor: relationshipTypeColors[type] }}
                  />
                  {type}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;