import React from 'react'
import { Users, Car, Building, TrendingUp, Activity, DollarSign } from 'lucide-react'

const stats = [
  {
    name: 'Online Players',
    value: '247',
    change: '+12%',
    changeType: 'positive',
    icon: Users,
  },
  {
    name: 'Total Vehicles',
    value: '1,284',
    change: '+3%',
    changeType: 'positive',
    icon: Car,
  },
  {
    name: 'Active Businesses',
    value: '156',
    change: '-2%',
    changeType: 'negative',
    icon: Building,
  },
  {
    name: 'Server Revenue',
    value: '$54,239',
    change: '+18%',
    changeType: 'positive',
    icon: DollarSign,
  },
]

const recentActivity = [
  { player: 'John_Doe', action: 'Purchased vehicle', time: '2 minutes ago' },
  { player: 'Jane_Smith', action: 'Joined faction', time: '5 minutes ago' },
  { player: 'Mike_Johnson', action: 'Bought house', time: '10 minutes ago' },
  { player: 'Sarah_Wilson', action: 'Started business', time: '15 minutes ago' },
]

export function DashboardOverview() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="admin-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-admin-text-secondary">
                  {stat.name}
                </p>
                <p className="text-2xl font-bold text-admin-text">{stat.value}</p>
              </div>
              <div className="h-12 w-12 bg-admin-primary/10 rounded-lg flex items-center justify-center">
                <stat.icon className="h-6 w-6 text-admin-primary" />
              </div>
            </div>
            <div className="mt-4">
              <span
                className={`text-sm font-medium ${
                  stat.changeType === 'positive'
                    ? 'text-admin-success'
                    : 'text-admin-danger'
                }`}
              >
                {stat.change}
              </span>
              <span className="text-sm text-admin-text-secondary ml-1">
                from last month
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="admin-card">
          <div className="p-6 border-b border-admin-border">
            <h3 className="text-lg font-medium text-admin-text">Recent Activity</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-admin-text">
                      {activity.player}
                    </p>
                    <p className="text-sm text-admin-text-secondary">
                      {activity.action}
                    </p>
                  </div>
                  <span className="text-xs text-admin-text-secondary">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="admin-card">
          <div className="p-6 border-b border-admin-border">
            <h3 className="text-lg font-medium text-admin-text">Server Performance</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-admin-text-secondary">CPU Usage</span>
                <span className="text-sm font-medium text-admin-text">45%</span>
              </div>
              <div className="w-full bg-admin-border rounded-full h-2">
                <div className="bg-admin-primary h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-admin-text-secondary">Memory Usage</span>
                <span className="text-sm font-medium text-admin-text">62%</span>
              </div>
              <div className="w-full bg-admin-border rounded-full h-2">
                <div className="bg-admin-success h-2 rounded-full" style={{ width: '62%' }}></div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-admin-text-secondary">Network Usage</span>
                <span className="text-sm font-medium text-admin-text">23%</span>
              </div>
              <div className="w-full bg-admin-border rounded-full h-2">
                <div className="bg-admin-warning h-2 rounded-full" style={{ width: '23%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
