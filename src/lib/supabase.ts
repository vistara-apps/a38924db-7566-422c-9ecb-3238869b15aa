import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database table names
export const TABLES = {
  USERS: 'users',
  GROUPS: 'groups',
  POSTS: 'posts',
  MATERIALS: 'materials',
  EVENTS: 'events',
  COMMENTS: 'comments',
  GROUP_MEMBERS: 'group_members',
  EVENT_ATTENDEES: 'event_attendees',
  POST_LIKES: 'post_likes',
} as const

// Database functions for type-safe queries
export const db = {
  // Users
  async getUser(userId: string) {
    return supabase
      .from(TABLES.USERS)
      .select('*')
      .eq('userId', userId)
      .single()
  },

  async createUser(user: any) {
    return supabase
      .from(TABLES.USERS)
      .insert(user)
      .select()
      .single()
  },

  async updateUser(userId: string, updates: any) {
    return supabase
      .from(TABLES.USERS)
      .update(updates)
      .eq('userId', userId)
      .select()
      .single()
  },

  // Groups
  async getGroups(limit = 20, offset = 0) {
    return supabase
      .from(TABLES.GROUPS)
      .select('*')
      .order('memberCount', { ascending: false })
      .range(offset, offset + limit - 1)
  },

  async getGroup(groupId: string) {
    return supabase
      .from(TABLES.GROUPS)
      .select('*')
      .eq('groupId', groupId)
      .single()
  },

  async createGroup(group: any) {
    return supabase
      .from(TABLES.GROUPS)
      .insert(group)
      .select()
      .single()
  },

  async searchGroups(query: string, category?: string) {
    let queryBuilder = supabase
      .from(TABLES.GROUPS)
      .select('*')
      .or(`name.ilike.%${query}%,description.ilike.%${query}%`)

    if (category) {
      queryBuilder = queryBuilder.eq('category', category)
    }

    return queryBuilder.order('memberCount', { ascending: false })
  },

  // Group membership
  async joinGroup(userId: string, groupId: string) {
    return supabase
      .from(TABLES.GROUP_MEMBERS)
      .insert({ userId, groupId })
  },

  async leaveGroup(userId: string, groupId: string) {
    return supabase
      .from(TABLES.GROUP_MEMBERS)
      .delete()
      .eq('userId', userId)
      .eq('groupId', groupId)
  },

  async getUserGroups(userId: string) {
    return supabase
      .from(TABLES.GROUP_MEMBERS)
      .select(`
        groupId,
        groups:groupId (*)
      `)
      .eq('userId', userId)
  },

  async isGroupMember(userId: string, groupId: string) {
    return supabase
      .from(TABLES.GROUP_MEMBERS)
      .select('userId')
      .eq('userId', userId)
      .eq('groupId', groupId)
      .single()
  },

  // Posts
  async getPosts(groupId?: string, limit = 20, offset = 0) {
    let queryBuilder = supabase
      .from(TABLES.POSTS)
      .select(`
        *,
        users:userId (*),
        groups:groupId (*)
      `)
      .order('createdAt', { ascending: false })
      .range(offset, offset + limit - 1)

    if (groupId) {
      queryBuilder = queryBuilder.eq('groupId', groupId)
    }

    return queryBuilder
  },

  async getPost(postId: string) {
    return supabase
      .from(TABLES.POSTS)
      .select(`
        *,
        users:userId (*),
        groups:groupId (*)
      `)
      .eq('postId', postId)
      .single()
  },

  async createPost(post: any) {
    return supabase
      .from(TABLES.POSTS)
      .insert(post)
      .select(`
        *,
        users:userId (*),
        groups:groupId (*)
      `)
      .single()
  },

  async likePost(userId: string, postId: string) {
    return supabase
      .from(TABLES.POST_LIKES)
      .insert({ userId, postId })
  },

  async unlikePost(userId: string, postId: string) {
    return supabase
      .from(TABLES.POST_LIKES)
      .delete()
      .eq('userId', userId)
      .eq('postId', postId)
  },

  async isPostLiked(userId: string, postId: string) {
    return supabase
      .from(TABLES.POST_LIKES)
      .select('userId')
      .eq('userId', userId)
      .eq('postId', postId)
      .single()
  },

  // Materials
  async getMaterials(groupId?: string, limit = 20, offset = 0) {
    let queryBuilder = supabase
      .from(TABLES.MATERIALS)
      .select(`
        *,
        users:userId (*),
        groups:groupId (*)
      `)
      .order('uploadDate', { ascending: false })
      .range(offset, offset + limit - 1)

    if (groupId) {
      queryBuilder = queryBuilder.eq('groupId', groupId)
    }

    return queryBuilder
  },

  async getMaterial(materialId: string) {
    return supabase
      .from(TABLES.MATERIALS)
      .select(`
        *,
        users:userId (*),
        groups:groupId (*)
      `)
      .eq('materialId', materialId)
      .single()
  },

  async createMaterial(material: any) {
    return supabase
      .from(TABLES.MATERIALS)
      .insert(material)
      .select(`
        *,
        users:userId (*),
        groups:groupId (*)
      `)
      .single()
  },

  async incrementDownloads(materialId: string) {
    return supabase
      .rpc('increment_downloads', { material_id: materialId })
  },

  async searchMaterials(query: string, tags?: string[]) {
    let queryBuilder = supabase
      .from(TABLES.MATERIALS)
      .select(`
        *,
        users:userId (*),
        groups:groupId (*)
      `)
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`)

    if (tags && tags.length > 0) {
      queryBuilder = queryBuilder.overlaps('tags', tags)
    }

    return queryBuilder.order('downloads', { ascending: false })
  },

  // Events
  async getEvents(limit = 20, offset = 0) {
    return supabase
      .from(TABLES.EVENTS)
      .select('*')
      .gte('dateTime', new Date().toISOString())
      .order('dateTime', { ascending: true })
      .range(offset, offset + limit - 1)
  },

  async getEvent(eventId: string) {
    return supabase
      .from(TABLES.EVENTS)
      .select('*')
      .eq('eventId', eventId)
      .single()
  },

  async createEvent(event: any) {
    return supabase
      .from(TABLES.EVENTS)
      .insert(event)
      .select()
      .single()
  },

  async searchEvents(query: string, tags?: string[]) {
    let queryBuilder = supabase
      .from(TABLES.EVENTS)
      .select('*')
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
      .gte('dateTime', new Date().toISOString())

    if (tags && tags.length > 0) {
      queryBuilder = queryBuilder.overlaps('tags', tags)
    }

    return queryBuilder.order('dateTime', { ascending: true })
  },

  // Comments
  async getComments(postId: string) {
    return supabase
      .from(TABLES.COMMENTS)
      .select(`
        *,
        users:userId (*)
      `)
      .eq('postId', postId)
      .order('createdAt', { ascending: true })
  },

  async createComment(comment: any) {
    return supabase
      .from(TABLES.COMMENTS)
      .insert(comment)
      .select(`
        *,
        users:userId (*)
      `)
      .single()
  },
}
