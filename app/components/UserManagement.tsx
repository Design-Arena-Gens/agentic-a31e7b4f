"use client";

import { useState } from "react";
import { Users, UserPlus, UserMinus, Search, Shield, Mail, Calendar, CheckCircle, XCircle, Clock } from "lucide-react";

export function UserManagement() {
  const [activeView, setActiveView] = useState("users");
  const [searchTerm, setSearchTerm] = useState("");

  const users = [
    {
      id: "USR-001",
      name: "John Smith",
      email: "john.smith@company.com",
      department: "Marketing",
      role: "Standard User",
      status: "active",
      devices: ["WKS-001", "MOB-001"],
      lastLogin: "2024-01-15 09:23",
      created: "2023-06-15",
      groups: ["Marketing", "Office 365 Users", "VPN Access"]
    },
    {
      id: "USR-002",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      department: "Engineering",
      role: "Power User",
      status: "active",
      devices: ["WKS-005", "MAC-002"],
      lastLogin: "2024-01-15 10:45",
      created: "2022-03-10",
      groups: ["Engineering", "GitHub Enterprise", "AWS Access", "VPN Access"]
    },
    {
      id: "USR-003",
      name: "Mike Chen",
      email: "mike.chen@company.com",
      department: "Design",
      role: "Standard User",
      status: "active",
      devices: ["MAC-001"],
      lastLogin: "2024-01-15 08:30",
      created: "2023-01-20",
      groups: ["Design", "Adobe CC Users", "VPN Access"]
    },
    {
      id: "USR-004",
      name: "Lisa Park",
      email: "lisa.park@company.com",
      department: "Finance",
      role: "Standard User",
      status: "locked",
      devices: ["WKS-012"],
      lastLogin: "2024-01-10 14:20",
      created: "2021-08-05",
      groups: ["Finance", "SAP Users", "VPN Access"]
    },
    {
      id: "USR-005",
      name: "David Wilson",
      email: "david.wilson@company.com",
      department: "Executive",
      role: "Executive",
      status: "active",
      devices: ["MAC-003", "MOB-003", "iPad-001"],
      lastLogin: "2024-01-15 07:15",
      created: "2020-02-01",
      groups: ["Executive", "All Access", "VPN Access"]
    }
  ];

  const onboardingRequests = [
    {
      id: "ONB-001",
      name: "Emma Davis",
      email: "emma.davis@company.com",
      department: "HR",
      startDate: "2024-01-22",
      status: "pending",
      requester: "HR Manager",
      requestDate: "2024-01-15",
      tasks: [
        { task: "Create AD account", status: "completed" },
        { task: "Assign Office 365 license", status: "completed" },
        { task: "Configure email", status: "in-progress" },
        { task: "Provision laptop", status: "pending" },
        { task: "Setup VPN access", status: "pending" }
      ]
    },
    {
      id: "ONB-002",
      name: "Alex Rodriguez",
      email: "alex.rodriguez@company.com",
      department: "Engineering",
      startDate: "2024-01-25",
      status: "in-progress",
      requester: "Engineering Manager",
      requestDate: "2024-01-14",
      tasks: [
        { task: "Create AD account", status: "completed" },
        { task: "Assign Office 365 license", status: "completed" },
        { task: "Configure email", status: "completed" },
        { task: "Provision MacBook Pro", status: "in-progress" },
        { task: "Setup development tools", status: "pending" },
        { task: "Grant GitHub access", status: "pending" },
        { task: "Setup VPN access", status: "pending" }
      ]
    }
  ];

  const offboardingRequests = [
    {
      id: "OFF-001",
      name: "Robert Brown",
      email: "robert.brown@company.com",
      department: "Sales",
      lastDay: "2024-01-18",
      status: "in-progress",
      requester: "Sales Manager",
      requestDate: "2024-01-10",
      tasks: [
        { task: "Disable AD account", status: "completed" },
        { task: "Revoke Office 365 license", status: "completed" },
        { task: "Forward email to manager", status: "completed" },
        { task: "Collect laptop and mobile", status: "in-progress" },
        { task: "Remove VPN access", status: "completed" },
        { task: "Archive user data", status: "pending" }
      ]
    }
  ];

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-700";
      case "locked": return "bg-red-100 text-red-700";
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "in-progress": return "bg-blue-100 text-blue-700";
      case "completed": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getTaskStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "in-progress": return <Clock className="h-4 w-4 text-blue-600" />;
      case "pending": return <Clock className="h-4 w-4 text-gray-400" />;
      default: return <XCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
          <p className="text-sm text-gray-600 mt-1">Manage users, onboarding, and offboarding processes</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            <UserPlus className="h-4 w-4" />
            <span>New User</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: "users", label: "Active Users", icon: Users },
              { id: "onboarding", label: "Onboarding", icon: UserPlus },
              { id: "offboarding", label: "Offboarding", icon: UserMinus },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition ${
                  activeView === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
                {tab.id === "users" && (
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-bold">
                    {users.length}
                  </span>
                )}
                {tab.id === "onboarding" && onboardingRequests.length > 0 && (
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full font-bold">
                    {onboardingRequests.length}
                  </span>
                )}
                {tab.id === "offboarding" && offboardingRequests.length > 0 && (
                  <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full font-bold">
                    {offboardingRequests.length}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeView === "users" && (
            <div className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users by name, email, or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Users List */}
              <div className="space-y-3">
                {filteredUsers.map((user) => (
                  <div key={user.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-lg font-bold text-blue-600">
                            {user.name.split(" ").map(n => n[0]).join("")}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-1">
                            <h3 className="font-bold text-gray-900">{user.name}</h3>
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(user.status)}`}>
                              {user.status}
                            </span>
                            {user.role === "Executive" && (
                              <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full flex items-center space-x-1">
                                <Shield className="h-3 w-3" />
                                <span>Executive</span>
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                            <div className="flex items-center space-x-1">
                              <Mail className="h-4 w-4" />
                              <span>{user.email}</span>
                            </div>
                            <span>•</span>
                            <span>{user.department}</span>
                            <span>•</span>
                            <span>{user.role}</span>
                          </div>
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span>Devices: {user.devices.join(", ")}</span>
                            <span>•</span>
                            <span>Last login: {user.lastLogin}</span>
                          </div>
                          <div className="mt-2">
                            <div className="flex flex-wrap gap-1">
                              {user.groups.map((group, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded">
                                  {group}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 transition">
                          Edit
                        </button>
                        <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-xs hover:bg-gray-300 transition">
                          Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === "onboarding" && (
            <div className="space-y-4">
              {onboardingRequests.map((request) => (
                <div key={request.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{request.name}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </div>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p><strong>Email:</strong> {request.email}</p>
                        <p><strong>Department:</strong> {request.department}</p>
                        <p><strong>Start Date:</strong> {request.startDate}</p>
                        <p><strong>Requested by:</strong> {request.requester} on {request.requestDate}</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium">
                      Complete Onboarding
                    </button>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="font-medium text-gray-900 mb-3">Onboarding Tasks</h4>
                    <div className="space-y-2">
                      {request.tasks.map((task, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div className="flex items-center space-x-3">
                            {getTaskStatusIcon(task.status)}
                            <span className="text-sm text-gray-900">{task.task}</span>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                            {task.status}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 text-sm text-gray-600">
                      Progress: {request.tasks.filter(t => t.status === "completed").length} / {request.tasks.length} completed
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeView === "offboarding" && (
            <div className="space-y-4">
              {offboardingRequests.map((request) => (
                <div key={request.id} className="border border-red-200 rounded-lg p-6 bg-red-50">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-bold text-gray-900">{request.name}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </div>
                      <div className="space-y-1 text-sm text-gray-700">
                        <p><strong>Email:</strong> {request.email}</p>
                        <p><strong>Department:</strong> {request.department}</p>
                        <p><strong>Last Day:</strong> {request.lastDay}</p>
                        <p><strong>Requested by:</strong> {request.requester} on {request.requestDate}</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium">
                      Complete Offboarding
                    </button>
                  </div>

                  <div className="border-t border-red-200 pt-4">
                    <h4 className="font-medium text-gray-900 mb-3">Offboarding Tasks</h4>
                    <div className="space-y-2">
                      {request.tasks.map((task, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-white rounded">
                          <div className="flex items-center space-x-3">
                            {getTaskStatusIcon(task.status)}
                            <span className="text-sm text-gray-900">{task.task}</span>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                            {task.status}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 text-sm text-gray-700">
                      Progress: {request.tasks.filter(t => t.status === "completed").length} / {request.tasks.length} completed
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
