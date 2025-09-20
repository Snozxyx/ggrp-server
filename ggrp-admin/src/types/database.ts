// Database entity types based on GGRP schema

export interface Player {
  id: number
  login: string
  email?: string
  social_name?: string
  social_id?: string
  ip: string
  ban_end?: number
  ban_admin?: string
  ban_reason?: string
  donate: number
  playtimecar: number
  lucky_wheel: number
  createdAt?: Date
  updatedAt?: Date
}

export interface Vehicle {
  id: number
  userId?: number
  model: string
  position?: string
  rotation?: string
  color1?: number
  color2?: number
  price: number
  number?: string
  fuel?: number
  mileage?: number
  tuning?: string
  locked?: boolean
  engine?: boolean
  createdAt?: Date
}

export interface Business {
  id: number
  name: string
  userId?: number
  type: number
  sub_type?: number
  money: number
  reserve_money?: number
  tax: number
  price: number
  upgrade?: number
  max_per_day?: number
  positions_data?: string
  catalog_data?: string
  createdAt?: Date
}

export interface House {
  id: number
  userId?: number
  name?: string
  price: number
  class: number
  position?: string
  interior?: string
  upgrade?: number
  locked?: boolean
  garage_positions?: string
  createdAt?: Date
}

export interface Faction {
  id: number
  name: string
  type: number
  money: number
  level: number
  members_limit: number
  ranks?: string
  members?: string
  vehicles?: string
  createdAt?: Date
}

export interface AdminLog {
  id: number
  adminName: string
  action: string
  target?: string
  reason?: string
  timestamp: Date
  ip?: string
}

export interface BankHistory {
  id: number
  userId: number
  type: 'deposit' | 'withdraw' | 'transfer'
  amount: number
  description?: string
  timestamp: Date
}

export interface ItemData {
  auto_id: number
  data_id: string
  item_id: number
  item_count: number
  item_data?: string
  location: string
  slotId: number
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// Admin panel specific types
export interface AdminUser {
  id: number
  username: string
  level: number
  permissions: string[]
  lastLogin: Date
}

export interface ServerStats {
  onlinePlayers: number
  totalPlayers: number
  totalVehicles: number
  activeBusinesses: number
  serverRevenue: number
  cpuUsage: number
  memoryUsage: number
  networkUsage: number
}

export interface RecentActivity {
  id: number
  player: string
  action: string
  timestamp: Date
  details?: string
}
