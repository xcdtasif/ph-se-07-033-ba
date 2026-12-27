import { seedUsersWithRole } from "../utils/seed-users.js"

export const TENANTS = [
  { name: "Tenant 01", email: "tenant01@example.com" },
  { name: "Tenant 02", email: "tenant02@example.com" },
  { name: "Tenant 03", email: "tenant03@example.com" },
  // Past tenants of one flat, so its reviews fill more than one page
  { name: "Tenant 05", email: "tenant05@example.com" },
  { name: "Tenant 06", email: "tenant06@example.com" },
  { name: "Tenant 07", email: "tenant07@example.com" },
  { name: "Tenant 08", email: "tenant08@example.com" },
  { name: "Tenant 09", email: "tenant09@example.com" },
  { name: "Tenant 10", email: "tenant10@example.com" },
  { name: "Tenant 11", email: "tenant11@example.com" },
  { name: "Tenant 12", email: "tenant12@example.com" },
  { name: "Tenant 13", email: "tenant13@example.com" },
  { name: "Tenant 14", email: "tenant14@example.com" },
]

const BANNED_TENANT = { name: "Tenant 04", email: "tenant04@example.com", isBanned: true }

export const seedTenants = () =>
  seedUsersWithRole([...TENANTS, BANNED_TENANT], "TENANT", "tenant", "tenants")
