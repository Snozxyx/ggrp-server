'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Users, 
  Car, 
  Building, 
  Home,
  Shield,
  Activity,
  Settings,
  Gamepad2,
  DollarSign
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Players', href: '/players', icon: Users },
  { name: 'Vehicles', href: '/vehicles', icon: Car },
  { name: 'Businesses', href: '/businesses', icon: Building },
  { name: 'Houses', href: '/houses', icon: Home },
  { name: 'Factions', href: '/factions', icon: Shield },
  { name: 'Economy', href: '/economy', icon: DollarSign },
  { name: 'Logs', href: '/logs', icon: Activity },
  { name: 'Events', href: '/events', icon: Gamepad2 },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 bg-admin-panel border-r border-admin-border">
      <div className="flex h-16 items-center px-6 border-b border-admin-border">
        <h1 className="text-xl font-bold text-admin-text">GGRP Admin</h1>
      </div>
      
      <nav className="mt-6 px-3">
        <ul className="space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-admin-primary text-white'
                      : 'text-admin-text-secondary hover:text-admin-text hover:bg-admin-border'
                  }`}
                >
                  <item.icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
