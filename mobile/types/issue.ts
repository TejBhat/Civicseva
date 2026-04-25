export type IssueType =
  | 'pothole'
  | 'garbage'
  | 'water'
  | 'light'
  | 'road'
  | 'drainage';

export type IssueStatus =
  | 'Pending'
  | 'Assigned'
  | 'In Progress'
  | 'Resolved'
  | 'Rejected';

export type IssuePriority = 'Low' | 'Medium' | 'High';

export interface IssueLocation {
  latitude: number;
  longitude: number;
  address: string;
  ward: string;
  city: string;
}

export interface IssueUpdate {
  label: string;
  done: boolean;
  time: string;
  note: string;
}

export interface IssueComment {
  id: string;
  author: string;
  time: string;
  text: string;
  isAuthority: boolean;
}

export interface Issue {
  id: string;
  type: IssueType;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  location: IssueLocation;
  imageUri: string | null;
  votes: number;
  reportedBy: string;
  authorityName: string;
  updates: IssueUpdate[];
  comments: IssueComment[];
  createdAt: string;
  updatedAt: string;
}

// What we send to the API when creating a new issue
export interface CreateIssuePayload {
  type: IssueType;
  title: string;
  description: string;
  location: IssueLocation;
  imageUri: string | null;
  landmark?: string;
}