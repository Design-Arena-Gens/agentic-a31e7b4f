"use client";

import { useState } from "react";
import {
  Activity, AlertTriangle, CheckCircle, Clock, Server,
  Users, Shield, Ticket, TrendingUp, Search, Plus,
  Laptop, Wifi, HardDrive, AlertCircle, XCircle
} from "lucide-react";
import { TicketList } from "./components/TicketList";
import { VulnerabilityMonitor } from "./components/VulnerabilityMonitor";
import { EndpointHealth } from "./components/EndpointHealth";
import { AIAssistant } from "./components/AIAssistant";
import { UserManagement } from "./components/UserManagement";
import { IntegrationStatus } from "./components/IntegrationStatus";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    { label: "Active Tickets", value: "23", icon: Ticket, color: "blue", trend: "+3" },
    { label: "Critical Vulnerabilities", value: "5", icon: AlertTriangle, color: "red", trend: "-2" },
    { label: "Healthy Endpoints", value: "847", icon: CheckCircle, color: "green", trend: "+12" },
    { label: "Avg Response Time", value: "4.2m", icon: Clock, color: "purple", trend: "-0.8m" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">IT Operations Hub</h1>
                <p className="text-sm text-gray-500">Enterprise Support & Vulnerability Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                <Plus className="h-4 w-4" />
                <span>New Ticket</span>
              </button>
              <div className="flex items-center space-x-2 text-sm">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-600">All Systems Operational</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              { id: "overview", label: "Overview", icon: Activity },
              { id: "tickets", label: "Tickets", icon: Ticket },
              { id: "vulnerabilities", label: "Vulnerabilities", icon: AlertTriangle },
              { id: "endpoints", label: "Endpoints", icon: Server },
              { id: "users", label: "User Management", icon: Users },
              { id: "ai", label: "AI Assistant", icon: Shield },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                      <p className={`text-sm mt-2 ${stat.trend.startsWith('+') ? 'text-green-600' : 'text-blue-600'}`}>
                        {stat.trend} from last week
                      </p>
                    </div>
                    <div className={`p-3 bg-${stat.color}-100 rounded-lg`}>
                      <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Integration Status */}
            <IntegrationStatus />

            {/* Quick Overview Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Tickets</h3>
                <div className="space-y-3">
                  {[
                    { id: "INC-2451", title: "VPN connection issues", priority: "high", status: "open" },
                    { id: "REQ-8832", title: "Software installation request", priority: "medium", status: "in-progress" },
                    { id: "INC-2449", title: "Printer not responding", priority: "low", status: "resolved" },
                  ].map((ticket) => (
                    <div key={ticket.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`h-2 w-2 rounded-full ${
                          ticket.priority === "high" ? "bg-red-500" :
                          ticket.priority === "medium" ? "bg-yellow-500" : "bg-green-500"
                        }`}></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{ticket.id}</p>
                          <p className="text-sm text-gray-600">{ticket.title}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        ticket.status === "open" ? "bg-blue-100 text-blue-700" :
                        ticket.status === "in-progress" ? "bg-yellow-100 text-yellow-700" :
                        "bg-green-100 text-green-700"
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Critical Vulnerabilities</h3>
                <div className="space-y-3">
                  {[
                    { cve: "CVE-2024-1234", severity: "critical", affected: 12 },
                    { cve: "CVE-2024-5678", severity: "high", affected: 8 },
                    { cve: "CVE-2024-9012", severity: "high", affected: 5 },
                  ].map((vuln, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <AlertTriangle className={`h-5 w-5 ${
                          vuln.severity === "critical" ? "text-red-600" : "text-orange-600"
                        }`} />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{vuln.cve}</p>
                          <p className="text-sm text-gray-600">{vuln.affected} endpoints affected</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        vuln.severity === "critical" ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                      }`}>
                        {vuln.severity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "tickets" && <TicketList />}
        {activeTab === "vulnerabilities" && <VulnerabilityMonitor />}
        {activeTab === "endpoints" && <EndpointHealth />}
        {activeTab === "users" && <UserManagement />}
        {activeTab === "ai" && <AIAssistant />}
      </main>
    </div>
  );
}
