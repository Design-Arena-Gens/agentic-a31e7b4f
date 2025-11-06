"use client";

import { CheckCircle, XCircle, RefreshCw, ExternalLink } from "lucide-react";

export function IntegrationStatus() {
  const integrations = [
    {
      name: "ServiceNow",
      status: "connected",
      lastSync: "2 min ago",
      tickets: 12,
      url: "https://company.service-now.com"
    },
    {
      name: "Jira",
      status: "connected",
      lastSync: "5 min ago",
      tickets: 8,
      url: "https://company.atlassian.net"
    },
    {
      name: "Freshservice",
      status: "connected",
      lastSync: "3 min ago",
      tickets: 3,
      url: "https://company.freshservice.com"
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Integration Status</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center space-x-1">
          <RefreshCw className="h-4 w-4" />
          <span>Sync All</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {integrations.map((integration, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-medium text-gray-900">{integration.name}</h4>
                <p className="text-xs text-gray-500 mt-1">Last sync: {integration.lastSync}</p>
              </div>
              {integration.status === "connected" ? (
                <CheckCircle className="h-5 w-5 text-green-500" />
              ) : (
                <XCircle className="h-5 w-5 text-red-500" />
              )}
            </div>
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{integration.tickets} active tickets</span>
                <a
                  href={integration.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
