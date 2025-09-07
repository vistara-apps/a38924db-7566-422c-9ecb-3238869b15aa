// Database Types based on the specified data model

export interface User {
  userId: string;
  farcasterId?: string;
  displayName: string;
  profilePicUrl?: string;
  bio?: string;
  joinedAt: string;
  walletAddress?: string;
}

export interface Group {
  groupId: string;
  name: string;
  description: string;
  category: string;
  createdAt: string;
  memberCount: number;
  isPrivate?: boolean;
  tags?: string[];
}

export interface Post {
  postId: string;
  groupId: string;
  userId: string;
  content: string;
  createdAt: string;
  likes: number;
  comments: number;
  user?: User;
  group?: Group;
}

export interface Material {
  materialId: string;
  groupId: string;
  userId: string;
  title: string;
  description: string;
  fileUrl: string;
  tags: string[];
  uploadDate: string;
  downloads: number;
  fileSize?: number;
  fileType?: string;
  user?: User;
  group?: Group;
}

export interface Event {
  eventId: string;
  title: string;
  description: string;
  dateTime: string;
  location: string;
  organizer: string;
  tags: string[];
  isVirtual?: boolean;
  maxAttendees?: number;
  currentAttendees?: number;
}

export interface Comment {
  commentId: string;
  postId: string;
  userId: string;
  content: string;
  createdAt: string;
  user?: User;
}

// UI Component Props Types
export interface GroupCardProps {
  group: Group;
  variant?: 'compact' | 'detailed';
  onJoin?: (groupId: string) => void;
  isJoined?: boolean;
}

export interface MaterialCardProps {
  material: Material;
  variant?: 'downloadable' | 'preview';
  onDownload?: (materialId: string) => void;
}

export interface EventCardProps {
  event: Event;
  variant?: 'upcoming' | 'past';
  onRegister?: (eventId: string) => void;
  isRegistered?: boolean;
}

export interface PostCardProps {
  post: Post;
  variant?: 'withActions' | 'commentThread';
  onLike?: (postId: string) => void;
  onComment?: (postId: string) => void;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  error?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  page: number;
  totalPages: number;
}

// Form Types
export interface CreateGroupForm {
  name: string;
  description: string;
  category: string;
  isPrivate: boolean;
  tags: string[];
}

export interface CreatePostForm {
  content: string;
  groupId: string;
}

export interface UploadMaterialForm {
  title: string;
  description: string;
  tags: string[];
  file: File;
  groupId: string;
}

// Store Types
export interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  groups: Group[];
  joinedGroups: string[];
  currentGroup: Group | null;
}

// Utility Types
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}
