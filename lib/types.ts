export type MemberStatus = "applied" | "interview" | "approved" | "active" | "suspended" | "rejected"
export type OrgType = "corporativo" | "individual" | "institucional"
export type Industry =
  | "educación"
  | "energía"
  | "infraestructura"
  | "servicios profesionales"
  | "banca"
  | "retail"
  | "turismo"
  | "tecnología"
  | "salud"
export type Country = "PE" | "UK"
export type MemberTier = "premium_plus" | "premium" | "institucional"
export type EventType = "Green Drinks" | "Desayuno corporativo" | "Cultural" | "Conferencia" | "Taller"
export type EventFormat = "virtual" | "presencial" | "híbrido"
export type PublicationType = "Revista" | "Reporte económico"
export type PartnerCategory = "académico" | "empresa" | "embajada"
export type AdminRole = "admin" | "member" | "guest"

export interface Member {
  id: string
  code: string
  firstName: string
  lastName: string
  orgName: string
  orgType: OrgType
  industry: Industry
  country: Country
  email: string
  phone: string
  website: string
  joinDate: string
  status: MemberStatus
  generation: number
  tier: MemberTier
  bio: string
}

export interface Event {
  id: string
  title: string
  type: EventType
  startAt: string
  endAt: string
  venue: string
  city: string
  format: EventFormat
  capacity: number
  description: string
  price: number
  tags: string[]
}

export interface News {
  id: string
  title: string
  slug: string
  coverImageUrl: string
  publishedAt: string
  summary: string
  body: string
  categories: string[]
  tags: string[]
}

export interface Publication {
  id: string
  title: string
  type: PublicationType
  publishedAt: string
  fileUrl: string
  issuuUrl: string
  summary: string
}

export interface Committee {
  id: string
  name: string
  description: string
  members: CommitteeMember[]
}

export interface CommitteeMember {
  id: string
  committeeId: string
  organizationName: string
  role: string
}

export interface Benefit {
  id: string
  title: string
  description: string
  tAndCUrl: string
  tiers: MemberTier[]
}

export interface Partner {
  id: string
  name: string
  website: string
  logoUrl: string
  category: PartnerCategory
}

export interface User {
  email: string
  password: string
  role: AdminRole
  tier?: MemberTier
}
