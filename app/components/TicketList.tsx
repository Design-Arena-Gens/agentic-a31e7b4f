"use client";

import { useState } from "react";
import { Search, Filter, Clock, User, Tag, ExternalLink } from "lucide-react";

export function TicketList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const tickets = [
    {
      id: "INC-2451",
      title: "VPN connection intermittent - Multiple users affected",
      description: "Users reporting VPN disconnections every 10-15 minutes",
      priority: "high",
      status: "open",
      assignee: "John Smith",
      created: "2024-01-15 09:23",
      category: "Network",
      source: "ServiceNow",
      sla: "2h remaining"
    },
    {
      id: "REQ-8832",
      title: "Adobe Creative Suite installation request",
      description: "Marketing team member needs Adobe CC for design work",
      priority: "medium",
      status: "in-progress",
      assignee: "Sarah Johnson",
      created: "2024-01-15 08:45",
      category: "Software",
      source: "Jira",
      sla: "6h remaining"
    },
    {
      id: "INC-2449",
      title: "HP LaserJet 4000 not responding to print jobs",
      description: "Printer showing as offline in Windows",
      priority: "low",
      status: "resolved",
      assignee: "Mike Chen",
      created: "2024-01-14 16:30",
      category: "Hardware",
      source: "Freshservice",
      sla: "Completed"
    },
    {
      id: "INC-2452",
      title: "Outlook not syncing emails - Executive user",
      description: "Email sync stopped working this morning, cache rebuild attempted",
      priority: "high",
      status: "open",
      assignee: "Lisa Park",
      created: "2024-01-15 10:15",
      category: "Email",
      source: "ServiceNow",
      sla: "1.5h remaining"
    },
    {
      id: "REQ-8835",
      title: "New employee onboarding - Access provisioning",
      description: "Set up accounts for new hire starting Monday",
      priority: "medium",
      status: "pending",
      assignee: "Unassigned",
      created: "2024-01-15 07:00",
      category: "Access",
      source: "ServiceNow",
      sla: "24h remaining"
    },
    {
      id: "INC-2448",
      title: "MacBook Pro battery not charging",
      description: "Device shows 'Not Charging' when plugged in",
      priority: "medium",
      status: "in-progress",
      assignee: "John Smith",
      created: "2024-01-14 14:20",
      category: "Hardware",
      source: "Jira",
      sla: "4h remaining"
    },
    {
      id: "INC-2447",
      title: "Windows 11 update causing blue screen errors",
      description: "Recent KB update causing BSOD on boot",
      priority: "critical",
      status: "escalated",
      assignee: "Level 3 Team",
      created: "2024-01-14 11:00",
      category: "Operating System",
      source: "Freshservice",
      sla: "Escalated"
    },
    {
      id: "REQ-8830",
      title: "Mobile device replacement - iPhone 12 screen cracked",
      description: "User dropped device, screen severely damaged",
      priority: "medium",
      status: "approved",
      assignee: "Sarah Johnson",
      created: "2024-01-13 15:45",
      category: "Mobile",
      source: "ServiceNow",
      sla: "12h remaining"
    }
  ];

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || ticket.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-red-100 text-red-700 border-red-300";
      case "high": return "bg-orange-100 text-orange-700 border-orange-300";
      case "medium": return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "low": return "bg-green-100 text-green-700 border-green-300";
      default: return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "bg-blue-100 text-blue-700";
      case "in-progress": return "bg-purple-100 text-purple-700";
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "resolved": return "bg-green-100 text-green-700";
      case "escalated": return "bg-red-100 text-red-700";
      case "approved": return "bg-teal-100 text-teal-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Ticket Management</h2>
          <p className="text-sm text-gray-600 mt-1">Track and manage support tickets across all platforms</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
            Export
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">
            Create Ticket
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tickets by ID or title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-3">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
              <option value="escalated">Escalated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600">Open</p>
          <p className="text-2xl font-bold text-blue-600">
            {tickets.filter(t => t.status === "open").length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600">In Progress</p>
          <p className="text-2xl font-bold text-purple-600">
            {tickets.filter(t => t.status === "in-progress").length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600">Resolved</p>
          <p className="text-2xl font-bold text-green-600">
            {tickets.filter(t => t.status === "resolved").length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-600">Escalated</p>
          <p className="text-2xl font-bold text-red-600">
            {tickets.filter(t => t.status === "escalated").length}
          </p>
        </div>
      </div>

      {/* Tickets List */}
      <div className="bg-white rounded-lg shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ticket</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SLA</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-gray-50 transition cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-start space-x-3">
                      <div>
                        <p className="text-sm font-medium text-blue-600">{ticket.id}</p>
                        <p className="text-sm font-medium text-gray-900">{ticket.title}</p>
                        <p className="text-xs text-gray-500 mt-1">{ticket.description}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Clock className="h-3 w-3 text-gray-400" />
                          <span className="text-xs text-gray-500">{ticket.created}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(ticket.status)}`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-900">{ticket.assignee}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Tag className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-900">{ticket.category}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-900">{ticket.sla}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-1">
                      <span className="text-sm text-gray-900">{ticket.source}</span>
                      <ExternalLink className="h-3 w-3 text-gray-400" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
