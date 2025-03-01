import { GraphData, Category, NodeType, RelationshipType } from '../types';

// This is a sample dataset that would be replaced with actual data
// In a real application, this would be loaded from an SVG or JSON file
export const sampleData: GraphData = {
  nodes: [
    {
      id: '1',
      name: 'Volodymyr Zelenskyy',
      category: Category.Political,
      type: NodeType.Person,
      description: 'President of Ukraine since 2019, former actor and comedian.',
      imageUrl: 'https://images.unsplash.com/photo-1648751474029-d9e4c3a2d0ff?q=80&w=100&auto=format&fit=crop'
    },
    {
      id: '2',
      name: 'Olena Zelenska',
      category: Category.Family,
      type: NodeType.Person,
      description: 'First Lady of Ukraine, screenwriter.',
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop'
    },
    {
      id: '3',
      name: 'Kvartal 95 Studio',
      category: Category.Media,
      type: NodeType.Organization,
      description: 'Ukrainian production company founded by Zelenskyy.'
    },
    {
      id: '4',
      name: 'Servant of the People',
      category: Category.Political,
      type: NodeType.Organization,
      description: 'Political party founded in 2018.'
    },
    {
      id: '5',
      name: 'Servant of the People (TV series)',
      category: Category.Media,
      type: NodeType.Other,
      description: 'Ukrainian political satire comedy television series.'
    },
    {
      id: '6',
      name: 'Kyiv National Economic University',
      category: Category.Educational,
      type: NodeType.Organization,
      description: 'University where Zelenskyy studied law.'
    },
    {
      id: '7',
      name: 'Joe Biden',
      category: Category.Political,
      type: NodeType.Person,
      description: 'President of the United States.',
      imageUrl: 'https://images.unsplash.com/photo-1618092388874-e262a562887f?q=80&w=100&auto=format&fit=crop'
    },
    {
      id: '8',
      name: 'NATO',
      category: Category.Political,
      type: NodeType.Organization,
      description: 'North Atlantic Treaty Organization.'
    },
    {
      id: '9',
      name: 'European Union',
      category: Category.Political,
      type: NodeType.Organization,
      description: 'Political and economic union of member states.'
    },
    {
      id: '10',
      name: 'United Nations',
      category: Category.Political,
      type: NodeType.Organization,
      description: 'International organization.'
    },
    {
      id: '11',
      name: 'Kryvyi Rih',
      category: Category.Other,
      type: NodeType.Place,
      description: 'City in Ukraine where Zelenskyy was born.'
    },
    {
      id: '12',
      name: 'Ukrainian Parliament',
      category: Category.Political,
      type: NodeType.Organization,
      description: 'Legislative body of Ukraine.'
    }
  ],
  links: [
    {
      source: '1',
      target: '2',
      type: RelationshipType.Personal,
      description: 'Married'
    },
    {
      source: '1',
      target: '3',
      type: RelationshipType.Professional,
      description: 'Founder'
    },
    {
      source: '1',
      target: '4',
      type: RelationshipType.Professional,
      description: 'Party Leader'
    },
    {
      source: '1',
      target: '5',
      type: RelationshipType.Professional,
      description: 'Actor'
    },
    {
      source: '1',
      target: '6',
      type: RelationshipType.Personal,
      description: 'Alumnus'
    },
    {
      source: '1',
      target: '7',
      type: RelationshipType.Professional,
      description: 'Diplomatic Relations'
    },
    {
      source: '1',
      target: '8',
      type: RelationshipType.Professional,
      description: 'Cooperation'
    },
    {
      source: '1',
      target: '9',
      type: RelationshipType.Professional,
      description: 'EU Membership Application'
    },
    {
      source: '1',
      target: '10',
      type: RelationshipType.Professional,
      description: 'UN Addresses'
    },
    {
      source: '1',
      target: '11',
      type: RelationshipType.Personal,
      description: 'Birthplace'
    },
    {
      source: '1',
      target: '12',
      type: RelationshipType.Professional,
      description: 'President'
    },
    {
      source: '3',
      target: '5',
      type: RelationshipType.Professional,
      description: 'Production'
    },
    {
      source: '4',
      target: '12',
      type: RelationshipType.Influence,
      description: 'Political Majority'
    },
    {
      source: '7',
      target: '8',
      type: RelationshipType.Professional,
      description: 'Member State Leader'
    },
    {
      source: '8',
      target: '9',
      type: RelationshipType.Professional,
      description: 'Cooperation'
    }
  ]
};