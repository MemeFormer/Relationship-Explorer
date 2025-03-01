import { Category, NodeType, RelationshipType } from '../types';

export const categoryColors: Record<Category, string> = {
  [Category.Political]: '#3b82f6', // blue-500
  [Category.Social]: '#ec4899', // pink-500
  [Category.Business]: '#f59e0b', // amber-500
  [Category.Media]: '#10b981', // emerald-500
  [Category.Family]: '#8b5cf6', // violet-500
  [Category.Historical]: '#6b7280', // gray-500
  [Category.Educational]: '#ef4444', // red-500
  [Category.Other]: '#6b7280', // gray-500
};

export const nodeTypeShapes = {
  [NodeType.Person]: 'circle',
  [NodeType.Organization]: 'rect',
  [NodeType.Event]: 'diamond',
  [NodeType.Place]: 'triangle',
  [NodeType.Other]: 'hexagon',
};

export const relationshipTypeColors: Record<RelationshipType, string> = {
  [RelationshipType.Personal]: '#8b5cf6', // violet-500
  [RelationshipType.Professional]: '#3b82f6', // blue-500
  [RelationshipType.Financial]: '#f59e0b', // amber-500
  [RelationshipType.Influence]: '#ef4444', // red-500
  [RelationshipType.Other]: '#6b7280', // gray-500
};

export const getCategoryColor = (category: Category): string => {
  return categoryColors[category] || categoryColors[Category.Other];
};

export const getRelationshipColor = (type: RelationshipType): string => {
  return relationshipTypeColors[type] || relationshipTypeColors[RelationshipType.Other];
};