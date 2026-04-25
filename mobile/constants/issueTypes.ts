import Colors from './colors';
import { IssueType } from '../types/issue';

export interface IssueTypeConfig {
  id: IssueType;
  label: string;
  emoji: string;
  color: string;
  description: string;
}

const issueTypes: IssueTypeConfig[] = [
  {
    id: 'pothole',
    label: 'Pothole',
    emoji: '🕳️',
    color: Colors.orange,
    description: 'Damaged or broken road surface',
  },
  {
    id: 'garbage',
    label: 'Garbage',
    emoji: '🗑️',
    color: Colors.green,
    description: 'Overflowing bins or illegal dumping',
  },
  {
    id: 'water',
    label: 'Water Leak',
    emoji: '💧',
    color: '#2196F3',
    description: 'Burst pipe or water logging',
  },
  {
    id: 'light',
    label: 'Streetlight',
    emoji: '💡',
    color: '#F0A500',
    description: 'Broken or non-functioning streetlight',
  },
  {
    id: 'road',
    label: 'Road Damage',
    emoji: '🚧',
    color: Colors.orange,
    description: 'Damaged road, divider or footpath',
  },
  {
    id: 'drainage',
    label: 'Drainage',
    emoji: '🌊',
    color: '#2196F3',
    description: 'Blocked or overflowing drainage',
  },
];

export default issueTypes;

// Helper — get config by id
export const getIssueTypeConfig = (id: IssueType): IssueTypeConfig =>
  issueTypes.find((t) => t.id === id) ?? issueTypes[0];