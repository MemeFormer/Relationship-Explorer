export interface Node {
  id: string;
  name: string;
  category: Category;
  type: NodeType;
  description?: string;
  imageUrl?: string;
}

export interface Link {
  source: string;
  target: string;
  type: RelationshipType;
  description?: string;
}

export interface GraphData {
  nodes: Node[];
  links: Link[];
}

export enum Category {
  Political = 'Political',
  Social = 'Social',
  Business = 'Business',
  Media = 'Media',
  Family = 'Family',
  Historical = 'Historical',
  Educational = 'Educational',
  Other = 'Other'
}

export enum NodeType {
  Person = 'Person',
  Organization = 'Organization',
  Event = 'Event',
  Place = 'Place',
  Other = 'Other'
}

export enum RelationshipType {
  Personal = 'Personal',
  Professional = 'Professional',
  Financial = 'Financial',
  Influence = 'Influence',
  Other = 'Other'
}

export interface FilterState {
  categories: Record<Category, boolean>;
  nodeTypes: Record<NodeType, boolean>;
  relationshipTypes: Record<RelationshipType, boolean>;
}