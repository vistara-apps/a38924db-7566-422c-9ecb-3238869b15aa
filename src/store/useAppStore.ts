import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, Group, Post, Material, Event } from '@/types'

interface AppState {
  // User state
  user: User | null
  isAuthenticated: boolean
  
  // Groups state
  groups: Group[]
  joinedGroups: string[]
  currentGroup: Group | null
  
  // Posts state
  posts: Post[]
  
  // Materials state
  materials: Material[]
  
  // Events state
  events: Event[]
  
  // UI state
  isLoading: boolean
  error: string | null
  
  // Search state
  searchQuery: string
  searchResults: {
    groups: Group[]
    materials: Material[]
    events: Event[]
  }
}

interface AppActions {
  // User actions
  setUser: (user: User | null) => void
  setAuthenticated: (isAuthenticated: boolean) => void
  updateUser: (updates: Partial<User>) => void
  
  // Groups actions
  setGroups: (groups: Group[]) => void
  addGroup: (group: Group) => void
  updateGroup: (groupId: string, updates: Partial<Group>) => void
  setCurrentGroup: (group: Group | null) => void
  joinGroup: (groupId: string) => void
  leaveGroup: (groupId: string) => void
  setJoinedGroups: (groupIds: string[]) => void
  
  // Posts actions
  setPosts: (posts: Post[]) => void
  addPost: (post: Post) => void
  updatePost: (postId: string, updates: Partial<Post>) => void
  likePost: (postId: string) => void
  unlikePost: (postId: string) => void
  
  // Materials actions
  setMaterials: (materials: Material[]) => void
  addMaterial: (material: Material) => void
  updateMaterial: (materialId: string, updates: Partial<Material>) => void
  incrementDownloads: (materialId: string) => void
  
  // Events actions
  setEvents: (events: Event[]) => void
  addEvent: (event: Event) => void
  updateEvent: (eventId: string, updates: Partial<Event>) => void
  
  // UI actions
  setLoading: (isLoading: boolean) => void
  setError: (error: string | null) => void
  
  // Search actions
  setSearchQuery: (query: string) => void
  setSearchResults: (results: AppState['searchResults']) => void
  clearSearch: () => void
  
  // Utility actions
  reset: () => void
}

type AppStore = AppState & AppActions

const initialState: AppState = {
  user: null,
  isAuthenticated: false,
  groups: [],
  joinedGroups: [],
  currentGroup: null,
  posts: [],
  materials: [],
  events: [],
  isLoading: false,
  error: null,
  searchQuery: '',
  searchResults: {
    groups: [],
    materials: [],
    events: [],
  },
}

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      // User actions
      setUser: (user) => set({ user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      updateUser: (updates) => set((state) => ({
        user: state.user ? { ...state.user, ...updates } : null
      })),
      
      // Groups actions
      setGroups: (groups) => set({ groups }),
      addGroup: (group) => set((state) => ({
        groups: [group, ...state.groups]
      })),
      updateGroup: (groupId, updates) => set((state) => ({
        groups: state.groups.map(group =>
          group.groupId === groupId ? { ...group, ...updates } : group
        )
      })),
      setCurrentGroup: (currentGroup) => set({ currentGroup }),
      joinGroup: (groupId) => set((state) => ({
        joinedGroups: [...state.joinedGroups, groupId],
        groups: state.groups.map(group =>
          group.groupId === groupId
            ? { ...group, memberCount: group.memberCount + 1 }
            : group
        )
      })),
      leaveGroup: (groupId) => set((state) => ({
        joinedGroups: state.joinedGroups.filter(id => id !== groupId),
        groups: state.groups.map(group =>
          group.groupId === groupId
            ? { ...group, memberCount: Math.max(0, group.memberCount - 1) }
            : group
        )
      })),
      setJoinedGroups: (joinedGroups) => set({ joinedGroups }),
      
      // Posts actions
      setPosts: (posts) => set({ posts }),
      addPost: (post) => set((state) => ({
        posts: [post, ...state.posts]
      })),
      updatePost: (postId, updates) => set((state) => ({
        posts: state.posts.map(post =>
          post.postId === postId ? { ...post, ...updates } : post
        )
      })),
      likePost: (postId) => set((state) => ({
        posts: state.posts.map(post =>
          post.postId === postId
            ? { ...post, likes: post.likes + 1 }
            : post
        )
      })),
      unlikePost: (postId) => set((state) => ({
        posts: state.posts.map(post =>
          post.postId === postId
            ? { ...post, likes: Math.max(0, post.likes - 1) }
            : post
        )
      })),
      
      // Materials actions
      setMaterials: (materials) => set({ materials }),
      addMaterial: (material) => set((state) => ({
        materials: [material, ...state.materials]
      })),
      updateMaterial: (materialId, updates) => set((state) => ({
        materials: state.materials.map(material =>
          material.materialId === materialId ? { ...material, ...updates } : material
        )
      })),
      incrementDownloads: (materialId) => set((state) => ({
        materials: state.materials.map(material =>
          material.materialId === materialId
            ? { ...material, downloads: material.downloads + 1 }
            : material
        )
      })),
      
      // Events actions
      setEvents: (events) => set({ events }),
      addEvent: (event) => set((state) => ({
        events: [...state.events, event].sort((a, b) =>
          new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime()
        )
      })),
      updateEvent: (eventId, updates) => set((state) => ({
        events: state.events.map(event =>
          event.eventId === eventId ? { ...event, ...updates } : event
        )
      })),
      
      // UI actions
      setLoading: (isLoading) => set({ isLoading }),
      setError: (error) => set({ error }),
      
      // Search actions
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setSearchResults: (searchResults) => set({ searchResults }),
      clearSearch: () => set({
        searchQuery: '',
        searchResults: {
          groups: [],
          materials: [],
          events: [],
        }
      }),
      
      // Utility actions
      reset: () => set(initialState),
    }),
    {
      name: 'campusconnect-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        joinedGroups: state.joinedGroups,
      }),
    }
  )
)

// Selectors for derived state
export const useUser = () => useAppStore((state) => state.user)
export const useIsAuthenticated = () => useAppStore((state) => state.isAuthenticated)
export const useGroups = () => useAppStore((state) => state.groups)
export const useJoinedGroups = () => useAppStore((state) => state.joinedGroups)
export const useCurrentGroup = () => useAppStore((state) => state.currentGroup)
export const usePosts = () => useAppStore((state) => state.posts)
export const useMaterials = () => useAppStore((state) => state.materials)
export const useEvents = () => useAppStore((state) => state.events)
export const useIsLoading = () => useAppStore((state) => state.isLoading)
export const useError = () => useAppStore((state) => state.error)
export const useSearchQuery = () => useAppStore((state) => state.searchQuery)
export const useSearchResults = () => useAppStore((state) => state.searchResults)

// Computed selectors
export const useIsGroupMember = (groupId: string) =>
  useAppStore((state) => state.joinedGroups.includes(groupId))

export const useGroupPosts = (groupId: string) =>
  useAppStore((state) => state.posts.filter(post => post.groupId === groupId))

export const useGroupMaterials = (groupId: string) =>
  useAppStore((state) => state.materials.filter(material => material.groupId === groupId))

export const useUserPosts = (userId: string) =>
  useAppStore((state) => state.posts.filter(post => post.userId === userId))

export const useUserMaterials = (userId: string) =>
  useAppStore((state) => state.materials.filter(material => material.userId === userId))
