import { mockData } from "./mock-data"

export function calculateMetrics() {
  const activeMembers = mockData.members.filter((m) => m.status === "active").length
  const totalMembers = mockData.members.length
  const conversionRate = ((activeMembers / totalMembers) * 100).toFixed(1)

  const upcomingEvents = mockData.events.filter((e) => new Date(e.date) > new Date()).length
  const pastEvents = mockData.events.filter((e) => new Date(e.date) <= new Date()).length

  const premiumMembers = mockData.members.filter((m) => m.tier === "premium").length
  const premiumPlusMembers = mockData.members.filter((m) => m.tier === "premium_plus").length
  const institutionalMembers = mockData.members.filter((m) => m.tier === "institucional").length

  const avgMembersPerCommittee = (mockData.members.length / mockData.committees.length).toFixed(1)

  return {
    activeMembers,
    totalMembers,
    conversionRate,
    upcomingEvents,
    pastEvents,
    premiumMembers,
    premiumPlusMembers,
    institutionalMembers,
    avgMembersPerCommittee,
    nps: 72,
    churnRate: 2.5,
    avgEventAttendance: 45,
  }
}

export function getAuditLog() {
  return [
    { timestamp: new Date(Date.now() - 3600000), action: "Login", user: "admin@demo.bpcc", status: "success" },
    { timestamp: new Date(Date.now() - 7200000), action: "Create Member", user: "admin@demo.bpcc", status: "success" },
    { timestamp: new Date(Date.now() - 10800000), action: "Update Event", user: "admin@demo.bpcc", status: "success" },
    { timestamp: new Date(Date.now() - 14400000), action: "Delete News", user: "admin@demo.bpcc", status: "success" },
  ]
}
