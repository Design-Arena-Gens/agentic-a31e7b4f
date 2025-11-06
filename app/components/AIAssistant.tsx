"use client";

import { useState } from "react";
import { Send, Bot, User, Sparkles, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

export function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm your AI IT Support Assistant. I can help you with:\n\n• Troubleshooting hardware and software issues\n• Creating and managing support tickets\n• Analyzing endpoint health and vulnerabilities\n• Providing step-by-step solutions for common IT problems\n• Escalating complex issues to appropriate teams\n\nHow can I assist you today?",
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState("");

  const suggestions = [
    "Help user with VPN connection issues",
    "Troubleshoot printer not responding",
    "Create ticket for software installation",
    "Check endpoint health status",
    "Analyze recent vulnerabilities"
  ];

  const insights = [
    {
      title: "Common Issues This Week",
      items: [
        { issue: "VPN connectivity problems", count: 12, trend: "+3" },
        { issue: "Outlook sync failures", count: 8, trend: "+2" },
        { issue: "Printer driver issues", count: 5, trend: "-1" }
      ]
    },
    {
      title: "AI Recommendations",
      items: [
        { recommendation: "Deploy Windows update KB5034441 to 23 devices", priority: "high" },
        { recommendation: "Review and patch 5 critical CVEs", priority: "critical" },
        { recommendation: "Investigate high disk usage on WKS-005", priority: "medium" }
      ]
    }
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      role: "user",
      content: input,
      timestamp: new Date().toISOString()
    };

    // Simulate AI response based on input
    let aiResponse = "";
    const lowerInput = input.toLowerCase();

    if (lowerInput.includes("vpn")) {
      aiResponse = "I can help troubleshoot VPN connection issues. Here's a systematic approach:\n\n**Step 1: Basic Checks**\n• Verify internet connectivity\n• Check if VPN client is up to date\n• Confirm credentials are correct\n\n**Step 2: Common Fixes**\n• Restart VPN client\n• Clear VPN cache: `netsh winsock reset`\n• Check firewall settings (ports 443, 1194, 1723)\n\n**Step 3: Advanced Diagnostics**\n• Test with different network (cellular hotspot)\n• Review VPN logs: `C:\\ProgramData\\VPN\\logs`\n• Verify DNS settings\n\nWould you like me to create a ticket and escalate this to Level 2 if these steps don't resolve the issue?";
    } else if (lowerInput.includes("printer")) {
      aiResponse = "Let's troubleshoot the printer issue:\n\n**Quick Fixes:**\n1. Check physical connections and power\n2. Verify printer shows as 'Ready' in Devices and Printers\n3. Restart Print Spooler service: `net stop spooler && net start spooler`\n\n**Driver Issues:**\n• Remove and reinstall printer driver\n• Download latest driver from manufacturer\n• Check for Windows updates\n\n**Network Printers:**\n• Ping printer IP to verify connectivity\n• Check if other users can print\n• Verify printer port settings\n\nI've also checked our knowledge base - this printer (HP LaserJet 4000) has a known issue with firmware version 2.x. Would you like me to create a ticket for firmware update?";
    } else if (lowerInput.includes("ticket")) {
      aiResponse = "I can help you create a ticket. Please provide:\n\n**Required Information:**\n• Issue description\n• Affected user/device\n• Priority level (Low/Medium/High/Critical)\n• Category (Hardware/Software/Network/Access)\n\nOr I can create a ticket based on our current conversation. Would you like me to:\n1. Create ticket in ServiceNow\n2. Create ticket in Jira\n3. Create ticket in Freshservice\n\nWhich system should I use?";
    } else if (lowerInput.includes("health") || lowerInput.includes("endpoint")) {
      aiResponse = "Here's the current endpoint health summary:\n\n**Overall Status:**\n• Total endpoints: 847\n• Healthy: 789 (93%)\n• Warning: 43 (5%)\n• Critical: 15 (2%)\n\n**Devices Requiring Attention:**\n1. WKS-012 - Critical (High CPU, no antivirus)\n2. WKS-005 - Warning (Low disk space: 8% free)\n3. MAC-004 - Offline (Last seen 2 hours ago)\n\n**Recommended Actions:**\n• Investigate WKS-012 immediately - potential malware\n• Schedule disk cleanup for WKS-005\n• Contact user of MAC-004 to verify device status\n\nWould you like me to create tickets for these issues?";
    } else if (lowerInput.includes("vulnerabilit")) {
      aiResponse = "Current vulnerability status:\n\n**Critical Vulnerabilities (2):**\n• CVE-2024-1234: Windows Kernel Privilege Escalation (12 devices)\n• CVE-2024-2345: Cisco IOS XE Auth Bypass (3 devices)\n\n**High Vulnerabilities (3):**\n• CVE-2024-5678: Chrome RCE (45 devices)\n• CVE-2024-9012: Adobe Reader (23 devices)\n• CVE-2024-6789: VMware vCenter (2 devices)\n\n**Patch Status:**\n• 5 patches available for immediate deployment\n• 2 patches pending vendor release\n\n**AI Recommendation:**\nPrioritize patching CVE-2024-2345 (CVSS 10.0) on network devices immediately. This is actively exploited in the wild.\n\nWould you like me to initiate patch deployment?";
    } else {
      aiResponse = "I understand you need assistance. I can help with:\n\n• **Level 1 Support**: Password resets, basic troubleshooting, software installations\n• **Level 2 Support**: Advanced diagnostics, system configurations, escalations\n• **Ticket Management**: Create, update, track tickets across ServiceNow, Jira, Freshservice\n• **Vulnerability Management**: CVE tracking, patch deployment, risk assessment\n• **Endpoint Monitoring**: Health checks, performance analysis, remote diagnostics\n• **User Management**: Onboarding, offboarding, access provisioning\n\nCould you provide more details about what you'd like help with?";
    }

    const assistantMessage = {
      role: "assistant",
      content: aiResponse,
      timestamp: new Date().toISOString()
    };

    setMessages([...messages, userMessage, assistantMessage]);
    setInput("");
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI Support Assistant</h2>
          <p className="text-sm text-gray-600 mt-1">Intelligent troubleshooting and automation powered by AI</p>
        </div>
        <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg">
          <Sparkles className="h-5 w-5 text-purple-600" />
          <span className="text-sm font-medium text-gray-900">AI Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2 space-y-4">
          {/* Chat Messages */}
          <div className="bg-white rounded-lg shadow h-[600px] flex flex-col">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message, index) => (
                <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex space-x-3 max-w-3xl ${message.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      message.role === "assistant" ? "bg-blue-100" : "bg-gray-100"
                    }`}>
                      {message.role === "assistant" ? (
                        <Bot className="h-5 w-5 text-blue-600" />
                      ) : (
                        <User className="h-5 w-5 text-gray-600" />
                      )}
                    </div>
                    <div className={`flex-1 ${message.role === "user" ? "text-right" : ""}`}>
                      <div className={`inline-block px-4 py-3 rounded-lg ${
                        message.role === "assistant"
                          ? "bg-gray-100 text-gray-900"
                          : "bg-blue-600 text-white"
                      }`}>
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="border-t border-gray-200 p-4">
              <div className="flex space-x-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Describe the issue or ask a question..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleSend}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium flex items-center space-x-2"
                >
                  <span>Send</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>

              {/* Suggestions */}
              <div className="flex flex-wrap gap-2 mt-3">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs hover:bg-gray-200 transition"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Insights Panel */}
        <div className="space-y-4">
          {/* AI Insights */}
          {insights.map((insight, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">{insight.title}</h3>
              <div className="space-y-3">
                {insight.items.map((item: any, idx: number) => (
                  <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                    {"issue" in item ? (
                      <>
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-medium text-gray-900">{item.issue}</p>
                          <span className="text-xs text-gray-500">{item.trend}</span>
                        </div>
                        <p className="text-xs text-gray-600">{item.count} occurrences</p>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center space-x-2 mb-1">
                          {item.priority === "critical" && <AlertTriangle className="h-4 w-4 text-red-500" />}
                          {item.priority === "high" && <TrendingUp className="h-4 w-4 text-orange-500" />}
                          {item.priority === "medium" && <CheckCircle className="h-4 w-4 text-yellow-500" />}
                          <span className={`text-xs font-bold uppercase ${
                            item.priority === "critical" ? "text-red-600" :
                            item.priority === "high" ? "text-orange-600" : "text-yellow-600"
                          }`}>
                            {item.priority}
                          </span>
                        </div>
                        <p className="text-sm text-gray-900">{item.recommendation}</p>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* AI Capabilities */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg shadow p-6 border border-blue-200">
            <h3 className="text-lg font-bold text-gray-900 mb-3">AI Capabilities</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Real-time issue analysis and diagnosis</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Automated ticket creation and routing</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Knowledge base search and recommendations</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Pattern recognition for recurring issues</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Predictive maintenance alerts</span>
              </li>
              <li className="flex items-start space-x-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Intelligent escalation decisions</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
