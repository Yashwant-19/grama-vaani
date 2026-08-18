
import type { ReactElement } from 'react';

export enum Page {
  HOME = 'Home',
  REPORT_ISSUE = 'Report Issue',
  SCHEMES = 'Schemes',
  E_SHIKSHA = 'E-Shiksha',
  DISCUSSION = 'Discussion',
  SUPPORT_DASHBOARD = 'Support',
  MAP = 'Map',
  LEADERBOARD = 'Leaderboard',
  NOTICEBOARD = 'Noticeboard',
}

export enum IssueStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved',
}

export enum IssuePriority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export enum IssueCategory {
  ELECTRICITY = 'Electricity',
  WATER = 'Water',
  HOSPITAL = 'Hospital',
  SCHOOL = 'School',
  ROADS = 'Roads',
  OTHER = 'Other',
}

export interface Issue {
  id: number;
  ticket: string;
  category: IssueCategory;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  upvotes: number;
  location: { x: number; y: number };
  village: string;
  submittedBy: string;
  date: string;
}

export interface Scheme {
  id: number;
  title: string;
  description: string;
  icon: ReactElement;
  keywords: string[];
  details: string;
  url: string;
  about: string;
  benefits: string[];
  eligibility: string[];
  documents: {
    mandatory: string[];
    optional?: string[];
  };
  applicationProcess: string[];
  currentStatus: string;
}

export interface DiscussionPost {
  id: number;
  author: string;
  avatar: string;
  title:string;
  content: string;
  timestamp: string;
  replies: { author: string; avatar: string; content: string; }[];
}

export interface Notice {
  id: number;
  title: string;
  content: string;
  date: string;
  time?: string;
  location?: string;
  authority: string;
  category: string;
  isImportant?: boolean;
  sourceUrl?: string;
}

export interface VillageStats {
  id: number;
  name: string;
  resolvedIssues: number;
  pendingIssues: number;
  totalIssues: number;
  rank: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface ShikshaPost {
  id: number;
  author: string;
  avatar: string;
  question: string;
  tag?: string;
  answers: {
    author: string;
    avatar: string;
    content: string;
  }[];
}

export interface GyanGangaResource {
  id: number;
  title: string;
  description: string;
  icon: string;
  url: string;
}