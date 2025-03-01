import React, { useState, useEffect, useRef } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Category, NodeType, RelationshipType, FilterState, Node } from './types';
import { sampleData } from './data/sampleData';
import Visualization from './components/Visualization';
import FilterPanel from './components/FilterPanel';
import Header from './components/Header';
import NodeDetail from './components/NodeDetail';
import Controls from './components/Controls';
import Legend from './components/Legend';
import Onboarding from './components/Onboarding';

function App() {
  // State for filters
  const [filters, setFilters] = useState<FilterState>({
    categories: Object.values(Category).reduce((acc, category) => {
      acc[category] = true;
      return acc;
    }, {} as Record<Category, boolean>),
    nodeTypes: Object.values(NodeType).reduce((acc, type) => {
      acc[type] = true;
      return acc;
    }, {} as Record<NodeType, boolean>),
    relationshipTypes: Object.values(RelationshipType).reduce((acc, type) => {
      acc[type] = true;
      return acc;
    }, {} as Record<RelationshipType, boolean>)
  });

  // State for search
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for selected node
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  
  // State for filter panel visibility
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  
  // State for onboarding
  const [showOnboarding, setShowOnboarding] = useState(true);
  
  // Reference to the transform component
  const transformComponentRef = useRef(null);

  // Check URL for node parameter on load
  useEffect(() => {
    const url = new URL(window.location.href);
    const nodeId = url.searchParams.get('node');
    
    if (nodeId) {
      const node = sampleData.nodes.find(n => n.id === nodeId);
      if (node) {
        setSelectedNode(node);
      }
    }
  }, []);

  // Update URL when selected node changes
  useEffect(() => {
    const url = new URL(window.location.href);
    
    if (selectedNode) {
      url.searchParams.set('node', selectedNode.id);
    } else {
      url.searchParams.delete('node');
    }
    
    window.history.replaceState({}, '', url.toString());
  }, [selectedNode]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const handleNodeSelect = (node: Node | null) => {
    setSelectedNode(node);
  };

  const handleToggleFilters = () => {
    setIsFilterPanelOpen(!isFilterPanelOpen);
  };

  const handleZoomIn = () => {
    if (transformComponentRef.current) {
      // @ts-ignore - The type definitions are not complete
      transformComponentRef.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (transformComponentRef.current) {
      // @ts-ignore - The type definitions are not complete
      transformComponentRef.current.zoomOut();
    }
  };

  const handleResetTransform = () => {
    if (transformComponentRef.current) {
      // @ts-ignore - The type definitions are not complete
      transformComponentRef.current.resetTransform();
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <Header 
        nodes={sampleData.nodes}
        onSearch={handleSearch}
        onNodeSelect={handleNodeSelect}
        onToggleFilters={handleToggleFilters}
      />
      
      <main className="flex-1 relative overflow-hidden">
        <TransformWrapper
          ref={transformComponentRef}
          initialScale={1}
          minScale={0.1}
          maxScale={8}
          wheel={{ step: 0.1 }}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              <TransformComponent wrapperClass="w-full h-full">
                <Visualization 
                  data={sampleData}
                  filters={filters}
                  searchTerm={searchTerm}
                  selectedNode={selectedNode}
                  onNodeSelect={handleNodeSelect}
                />
              </TransformComponent>
              
              <Controls 
                onZoomIn={zoomIn}
                onZoomOut={zoomOut}
                onReset={resetTransform}
                selectedNodeId={selectedNode?.id || null}
              />
            </>
          )}
        </TransformWrapper>
        
        <FilterPanel 
          filters={filters}
          onFilterChange={handleFilterChange}
          isOpen={isFilterPanelOpen}
          onToggle={handleToggleFilters}
        />
        
        <Legend />
        
        {selectedNode && (
          <NodeDetail 
            node={selectedNode}
            links={sampleData.links}
            nodes={sampleData.nodes}
            onClose={() => setSelectedNode(null)}
            onNodeSelect={handleNodeSelect}
          />
        )}
      </main>
      
      {showOnboarding && (
        <Onboarding onClose={() => setShowOnboarding(false)} />
      )}
    </div>
  );
}

export default App;