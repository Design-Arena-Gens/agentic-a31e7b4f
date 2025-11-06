"use client";

import { useState } from "react";
import { Laptop, Monitor, Smartphone, HardDrive, Cpu, Wifi, Activity, AlertCircle, CheckCircle, Clock } from "lucide-react";

export function EndpointHealth() {
  const [selectedType, setSelectedType] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const endpoints = [
    {
      id: "WKS-001",
      name: "Marketing-Desktop-01",
      type: "Windows Desktop",
      user: "john.smith@company.com",
      status: "healthy",
      os: "Windows 11 Pro 23H2",
      lastSeen: "2 min ago",
      cpu: 23,
      memory: 45,
      disk: 67,
      issues: [],
      ip: "192.168.1.101"
    },
    {
      id: "WKS-005",
      name: "Engineering-Laptop-05",
      type: "Windows Laptop",
      user: "sarah.johnson@company.com",
      status: "warning",
      os: "Windows 11 Pro 22H2",
      lastSeen: "5 min ago",
      cpu: 78,
      memory: 89,
      disk: 92,
      issues: ["High disk usage", "Outdated OS version"],
      ip: "192.168.1.105"
    },
    {
      id: "MAC-001",
      name: "Design-MacBook-01",
      type: "macOS Laptop",
      user: "mike.chen@company.com",
      status: "healthy",
      os: "macOS Sonoma 14.2",
      lastSeen: "1 min ago",
      cpu: 34,
      memory: 56,
      disk: 45,
      issues: [],
      ip: "192.168.1.201"
    },
    {
      id: "WKS-012",
      name: "Finance-Desktop-12",
      type: "Windows Desktop",
      user: "lisa.park@company.com",
      status: "critical",
      os: "Windows 10 Pro 22H2",
      lastSeen: "45 min ago",
      cpu: 95,
      memory: 98,
      disk: 88,
      issues: ["No antivirus running", "Critical Windows updates pending", "High CPU usage"],
      ip: "192.168.1.112"
    },
    {
      id: "MOB-003",
      name: "iPhone-Executive-03",
      type: "iOS Mobile",
      user: "david.wilson@company.com",
      status: "healthy",
      os: "iOS 17.2",
      lastSeen: "10 min ago",
      cpu: 15,
      memory: 34,
      disk: 56,
      issues: [],
      ip: "10.0.0.23"
    },
    {
      id: "WKS-008",
      name: "HR-Laptop-08",
      type: "Windows Laptop",
      user: "emma.davis@company.com",
      status: "warning",
      os: "Windows 11 Pro 23H2",
      lastSeen: "3 min ago",
      cpu: 45,
      memory: 67,
      disk: 85,
      issues: ["Low disk space"],
      ip: "192.168.1.108"
    },
    {
      id: "MAC-004",
      name: "Dev-MacBook-04",
      type: "macOS Laptop",
      user: "alex.rodriguez@company.com",
      status: "offline",
      os: "macOS Ventura 13.6",
      lastSeen: "2 hours ago",
      cpu: 0,
      memory: 0,
      disk: 71,
      issues: ["Device offline", "Outdated OS"],
      ip: "192.168.1.204"
    },
    {
      id: "SRV-003",
      name: "App-Server-03",
      type: "Windows Server",
      user: "IT Infrastructure",
      status: "healthy",
      os: "Windows Server 2022",
      lastSeen: "30 sec ago",
      cpu: 42,
      memory: 68,
      disk: 54,
      issues: [],
      ip: "10.10.10.13"
    },
    {
      id: "MOB-007",
      name: "Android-Sales-07",
      type: "Android Mobile",
      user: "rachel.kim@company.com",
      status: "warning",
      os: "Android 13",
      lastSeen: "20 min ago",
      cpu: 28,
      memory: 72,
      disk: 88,
      issues: ["Security patch overdue"],
      ip: "10.0.0.47"
    },
    {
      id: "WKS-015",
      name: "Support-Desktop-15",
      type: "Windows Desktop",
      user: "chris.martinez@company.com",
      status: "healthy",
      os: "Windows 11 Pro 23H2",
      lastSeen: "1 min ago",
      cpu: 31,
      memory: 48,
      disk: 59,
      issues: [],
      ip: "192.168.1.115"
    }
  ];

  const filteredEndpoints = endpoints.filter(endpoint => {
    const matchesType = selectedType === "all" || endpoint.type.toLowerCase().includes(selectedType.toLowerCase());
    const matchesStatus = selectedStatus === "all" || endpoint.status === selectedStatus;
    return matchesType && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "text-green-600 bg-green-100";
      case "warning": return "text-yellow-600 bg-yellow-100";
      case "critical": return "text-red-600 bg-red-100";
      case "offline": return "text-gray-600 bg-gray-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "healthy": return <CheckCircle className="h-5 w-5" />;
      case "warning": return <AlertCircle className="h-5 w-5" />;
      case "critical": return <AlertCircle className="h-5 w-5" />;
      case "offline": return <Clock className="h-5 w-5" />;
      default: return <Activity className="h-5 w-5" />;
    }
  };

  const getTypeIcon = (type: string) => {
    if (type.includes("Desktop")) return <Monitor className="h-5 w-5" />;
    if (type.includes("Laptop")) return <Laptop className="h-5 w-5" />;
    if (type.includes("Mobile")) return <Smartphone className="h-5 w-5" />;
    return <Laptop className="h-5 w-5" />;
  };

  const stats = [
    { label: "Total Endpoints", value: endpoints.length, color: "blue" },
    { label: "Healthy", value: endpoints.filter(e => e.status === "healthy").length, color: "green" },
    { label: "Warning", value: endpoints.filter(e => e.status === "warning").length, color: "yellow" },
    { label: "Critical", value: endpoints.filter(e => e.status === "critical").length, color: "red" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Endpoint Health Monitor</h2>
          <p className="text-sm text-gray-600 mt-1">Real-time monitoring of all managed devices</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
            Export Report
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
            Run Health Check
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-600">{stat.label}</p>
            <p className={`text-3xl font-bold text-${stat.color}-600 mt-1`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Device Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="windows">Windows</option>
              <option value="macos">macOS</option>
              <option value="mobile">Mobile</option>
              <option value="server">Server</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="healthy">Healthy</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
              <option value="offline">Offline</option>
            </select>
          </div>
        </div>
      </div>

      {/* Endpoints Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredEndpoints.map((endpoint) => (
          <div key={endpoint.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  {getTypeIcon(endpoint.type)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{endpoint.name}</h3>
                  <p className="text-sm text-gray-600">{endpoint.id}</p>
                </div>
              </div>
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(endpoint.status)}`}>
                {getStatusIcon(endpoint.status)}
                <span className="text-xs font-medium">{endpoint.status}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-500">Type:</span>
                  <span className="ml-2 text-gray-900 font-medium">{endpoint.type}</span>
                </div>
                <div>
                  <span className="text-gray-500">Last Seen:</span>
                  <span className="ml-2 text-gray-900 font-medium">{endpoint.lastSeen}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500">User:</span>
                  <span className="ml-2 text-gray-900 font-medium">{endpoint.user}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500">OS:</span>
                  <span className="ml-2 text-gray-900 font-medium">{endpoint.os}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500">IP:</span>
                  <span className="ml-2 text-gray-900 font-medium font-mono text-xs">{endpoint.ip}</span>
                </div>
              </div>

              {/* Resource Usage */}
              {endpoint.status !== "offline" && (
                <div className="space-y-2 pt-3 border-t border-gray-200">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">CPU Usage</span>
                      <span className="font-medium text-gray-900">{endpoint.cpu}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          endpoint.cpu > 80 ? "bg-red-500" : endpoint.cpu > 60 ? "bg-yellow-500" : "bg-green-500"
                        }`}
                        style={{ width: `${endpoint.cpu}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">Memory Usage</span>
                      <span className="font-medium text-gray-900">{endpoint.memory}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          endpoint.memory > 80 ? "bg-red-500" : endpoint.memory > 60 ? "bg-yellow-500" : "bg-green-500"
                        }`}
                        style={{ width: `${endpoint.memory}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">Disk Usage</span>
                      <span className="font-medium text-gray-900">{endpoint.disk}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          endpoint.disk > 80 ? "bg-red-500" : endpoint.disk > 60 ? "bg-yellow-500" : "bg-green-500"
                        }`}
                        style={{ width: `${endpoint.disk}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Issues */}
              {endpoint.issues.length > 0 && (
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-xs font-medium text-gray-700 mb-2">Active Issues:</p>
                  <ul className="space-y-1">
                    {endpoint.issues.map((issue, index) => (
                      <li key={index} className="flex items-center space-x-2 text-xs">
                        <AlertCircle className="h-3 w-3 text-red-500 flex-shrink-0" />
                        <span className="text-gray-700">{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Actions */}
              <div className="flex space-x-2 pt-3 border-t border-gray-200">
                <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
                  View Details
                </button>
                <button className="flex-1 px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition text-sm font-medium">
                  Remote Connect
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
