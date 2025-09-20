// Database types for GGRP Admin Panel based on actual schema

export interface AccountEntity {
  id: number;
  promocode_my?: string;
  promocode_my_reward: number;
  freeFamily: number;
  promocode?: string;
  email: string;
  social_name: string;
  social_id: string;
  social_id_real: string;
  social_name_register: string;
  social_id_register: string;
  social_id_real_register: string;
  ip: string;
  ip_register: string;
  hash: string;
  hash_register: string;
  login: string;
  password: string;
  donate: number;
  ban_end: number;
  ban_admin: number;
  ban_reason?: string;
  playtimecar: number;
  media: number;
  lucky_wheel: number;
}

export interface UserEntity {
  id: number;
  admin_name: string;
  rp_name: string;
  chips: number;
  money: number;
  bank_money: number;
  bank_number: string;
  bank_tarif: number;
  crypto_money: number;
  crypto_number?: string;
  exp: number;
  level: number;
  fraction: number;
  rank: number;
  fraction_warns: number;
  tag?: string;
  position: string; // JSON string
  skin?: string; // JSON string
  tattoos: string; // JSON array
  dress: string; // JSON object
  age: number;
  health: number;
  armour: number;
  water: number;
  food: number;
  social_number?: string;
  prison?: string;
  jail_time: number;
  jail_time_admin: number;
  jail_reason: string;
  jail_reason_admin: string;
  wanted_level: number;
  wanted_reason?: string;
  hotkeys: string; // JSON array
  heal_time: number;
  ill_data: string; // JSON object
  job_stats_data: string; // JSON object
  licenses_data: string; // JSON array
  purchased_anims: string; // JSON array
  quests_data?: string;
  online: number;
  ban_end: number;
  ban_admin: number;
  ban_reason?: string;
  warns_data?: string;
  vehicles_limit: number;
  admin_level: number;
  helper_level: number;
  deliver_total: number;
  deliver_current: number;
  deliver_level: number;
  vip?: string;
  vip_end: number;
  quest_line: number;
  success_item?: string;
  achievements_item?: string;
  date_reg: number;
  date_auth: number;
  played_time: number;
  family: number;
  familyRank: number;
  familyScores: number;
  familyReputationPoints: number;
  playtimecar: number;
  inventory_level: number;
  drift_best: number;
  roulette_storage?: string;
  robberyTask_nextAvailableTime: number;
  isCasinoHelpShowed: number;
  farmerExp: number;
  selectedBag?: number;
  isFreeChipTuningUsed: number;
  candyCount: number;
  lollipops: number;
  fish_stats: string; // JSON object
  walkingStyle: number;
  _stats: string; // JSON object
  accountId?: number;
  partnerId?: number;
}

export interface VehicleEntity {
  id: number;
  model: string;
  position: string; // JSON string
  color_primary: string; // JSON array
  color_secondary: string; // JSON array
  color_neon: string; // JSON array
  color_tyre_smoke: string; // JSON array
  number: string;
  tax: number;
  cost: number;
  donate: number;
  fuel: number;
  key: number;
  keyProtect: number;
  fine: number;
  fine_day: number;
  fine_reason?: string;
  tuning_data: string; // JSON array
  livery: number;
  dirt: number;
  driftAngle: number;
  driftSpeed: number;
  fromRank: number;
  chipTuningData?: string; // JSON string
  isAutopilotInstalled: number;
  carSharingData?: string; // JSON string
  userId?: number;
  familyId?: number;
  isAutoSoundInstalled: number;
}

export interface BusinessEntity {
  id: number;
  name: string;
  mafiaOwner: number;
  type: number;
  sub_type: number;
  dimension: number;
  money: number;
  reserve_money: number;
  tax: number;
  price: number;
  upgrade: number;
  param1: number;
  donate: number;
  multiple_price: number;
  max_per_day: number;
  positions_data: string; // JSON array
  bankId: number;
  catalog_data: string; // JSON text
  userId?: number;
}

export interface HouseEntity {
  id: number;
  name: string;
  x: number;
  y: number;
  z: number;
  h: number;
  d: number;
  interrior: number;
  car_x: number;
  car_y: number;
  car_z: number;
  car_h: number;
  car_d: number;
  car_interrior: number;
  forFamily: number;
  forTp: number;
  residents_list: string; // JSON array
  tax: number;
  price: number;
  stock: number;
  key: number;
  opened: number;
  air_x: number;
  air_y: number;
  air_z: number;
  air_h: number;
  air_d: number;
  haveChest: number;
  haveChestLevel: number;
  haveMoneyChest: number;
  moneyChestData: number;
  miningDataParams?: string;
  agencyTime: number;
  userId?: number;
  familyId?: number;
}

export interface AdminLog {
  id: number;
  admin_id: number;
  admin_name: string;
  action: string;
  target_id?: number;
  target_name?: string;
  details: string;
  timestamp: string;
}

// Combined interfaces for API responses (joined data)
export interface PlayerData {
  // From account_entity
  id: number;
  login: string;
  email: string;
  social_name: string;
  ip: string;
  ban_end: number;
  ban_admin: number;
  ban_reason?: string;
  donate: number;
  playtimecar: number;
  lucky_wheel: number;
  social_id: string;
  
  // From user_entity  
  rp_name?: string;
  admin_level?: number;
  level?: number;
  money?: number;
  bank_money?: number;
  fraction?: number;
  rank?: number;
  online?: number;
  date_reg?: number;
  date_auth?: number;
  played_time?: number;
  user_ban_end?: number;
  user_ban_admin?: number;
  user_ban_reason?: string;
}

export interface VehicleData extends VehicleEntity {
  owner_name?: string; // From JOIN with account_entity
}

// Legacy type aliases for backward compatibility
export type Account = AccountEntity;
export type Player = PlayerData;
export type Vehicle = VehicleData;
export type Business = BusinessEntity;
export type House = HouseEntity;
export type Faction = any; // Will be defined when faction_entity is analyzed

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Admin panel specific types
export interface AdminUser {
  id: number;
  username: string;
  level: number;
  permissions: string[];
  lastLogin: Date;
}

export interface ServerStats {
  onlinePlayers: number;
  totalPlayers: number;
  totalVehicles: number;
  activeBusinesses: number;
  serverRevenue: number;
  cpuUsage: number;
  memoryUsage: number;
  networkUsage: number;
}

export interface RecentActivity {
  id: number;
  player: string;
  action: string;
  timestamp: Date;
  details?: string;
}
