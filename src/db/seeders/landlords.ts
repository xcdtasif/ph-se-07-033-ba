import { seedUsersWithRole } from "../utils/seed-users.js"

export const LANDLORDS = [
  { name: "Landlord 01", email: "landlord01@example.com" },
  { name: "Landlord 02", email: "landlord02@example.com" },
  { name: "Landlord 03", email: "landlord03@example.com" },
]

export const BANNED_LANDLORD = {
  name: "Landlord 04",
  email: "landlord04@example.com",
  isBanned: true,
}

export const seedLandlords = () =>
  seedUsersWithRole([...LANDLORDS, BANNED_LANDLORD], "LANDLORD", "landlord", "landlords")
