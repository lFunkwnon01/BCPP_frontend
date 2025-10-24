import type {
  Member,
  Event,
  News,
  Publication,
  Committee,
  Benefit,
  Partner,
  User,
  Industry,
  OrgType,
  MemberTier,
  MemberStatus,
  EventType,
  EventFormat,
  PartnerCategory,
} from "./types"

// Member code generator
export function nextMemberCode(existingCodes: string[], generation: number, year: number, typeDigit: number): string {
  const g = String(generation)
  const yy = String(year % 100).padStart(2, "0")
  const t = String(typeDigit)
  const prefix = `${g}${yy}${t}`
  const seqs = existingCodes
    .filter((c) => c.startsWith(prefix))
    .map((c) => Number.parseInt(c.slice(4), 10))
    .filter((n) => !Number.isNaN(n))
  const next = (seqs.length ? Math.max(...seqs) : 0) + 1
  return `${prefix}${String(next).padStart(3, "0")}`
}

const firstNamesPeruanos = [
  "Juan",
  "María",
  "Carlos",
  "Ana",
  "Pedro",
  "Rosa",
  "Luis",
  "Carmen",
  "Miguel",
  "Isabel",
  "Diego",
  "Patricia",
  "Fernando",
  "Gabriela",
  "Ricardo",
]
const firstNamesBritanicos = [
  "James",
  "Elizabeth",
  "Robert",
  "Margaret",
  "William",
  "Jennifer",
  "David",
  "Sarah",
  "Richard",
  "Emma",
  "Charles",
  "Victoria",
  "Andrew",
  "Charlotte",
  "Edward",
]
const lastNamesPeruanos = [
  "García",
  "Rodríguez",
  "Martínez",
  "López",
  "González",
  "Pérez",
  "Sánchez",
  "Flores",
  "Morales",
  "Quispe",
  "Huamán",
  "Castillo",
  "Vargas",
  "Mendoza",
  "Ramos",
]
const lastNamesBritanicos = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Miller",
  "Davis",
  "Wilson",
  "Moore",
  "Taylor",
  "Anderson",
  "Thomas",
  "Jackson",
  "White",
  "Harris",
]
const orgNames = [
  "UPC",
  "Cambridge",
  "Estudio Olaechea",
  "Escuelas del Mundo",
  "Británico",
  "Global Skills",
  "St. George College",
  "Oxford University Press",
  "EY Perú",
  "PwC Perú",
  "Mace",
  "AECOM",
  "Barzola Asociados",
  "Libélula",
  "Multi valve",
]
const industries: Industry[] = [
  "educación",
  "energía",
  "infraestructura",
  "servicios profesionales",
  "banca",
  "retail",
  "turismo",
  "tecnología",
  "salud",
]

function generateMembers(count: number): Member[] {
  const members: Member[] = []
  const codes: string[] = []

  for (let i = 0; i < count; i++) {
    const isBritish = Math.random() > 0.7
    const firstName = isBritish
      ? firstNamesBritanicos[Math.floor(Math.random() * firstNamesBritanicos.length)]
      : firstNamesPeruanos[Math.floor(Math.random() * firstNamesPeruanos.length)]
    const lastName = isBritish
      ? lastNamesBritanicos[Math.floor(Math.random() * lastNamesBritanicos.length)]
      : lastNamesPeruanos[Math.floor(Math.random() * lastNamesPeruanos.length)]

    const rand = Math.random()
    const orgType: OrgType = rand < 0.7 ? "corporativo" : rand < 0.9 ? "institucional" : "individual"
    const typeDigit = orgType === "corporativo" ? 1 : orgType === "individual" ? 2 : 3

    const generation = Math.floor(Math.random() * 3) + 1
    const year = 2025
    const code = nextMemberCode(codes, generation, year, typeDigit)
    codes.push(code)

    const joinDate = new Date(
      2018 + Math.floor(Math.random() * 7),
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28) + 1,
    )
    const tier: MemberTier = Math.random() > 0.6 ? "premium_plus" : Math.random() > 0.5 ? "premium" : "institucional"

    members.push({
      id: `member-${i}`,
      code,
      firstName,
      lastName,
      orgName: orgNames[Math.floor(Math.random() * orgNames.length)],
      orgType,
      industry: industries[Math.floor(Math.random() * industries.length)],
      country: isBritish ? "UK" : "PE",
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@bpcc.org.pe`,
      phone: `+51 ${Math.floor(Math.random() * 900000000 + 100000000)}`,
      website: `https://${firstName.toLowerCase()}-${lastName.toLowerCase()}.com`,
      joinDate: joinDate.toISOString().split("T")[0],
      status: ["applied", "interview", "approved", "active", "suspended"][
        Math.floor(Math.random() * 5)
      ] as MemberStatus,
      generation,
      tier,
      bio: `Profesional con experiencia en ${industries[Math.floor(Math.random() * industries.length)]}.`,
    })
  }

  return members
}

function generateEvents(count: number): Event[] {
  const events: Event[] = []
  const eventTypes: EventType[] = ["Green Drinks", "Desayuno corporativo", "Cultural", "Conferencia", "Taller"]
  const formats: EventFormat[] = ["virtual", "presencial", "híbrido"]
  const cities = ["Lima", "Arequipa", "Cusco", "Trujillo", "Londres"]

  for (let i = 0; i < count; i++) {
    const startDate = new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
    const endDate = new Date(startDate.getTime() + 3600000 * (2 + Math.floor(Math.random() * 4)))

    events.push({
      id: `event-${i}`,
      title: `${eventTypes[Math.floor(Math.random() * eventTypes.length)]} - ${i + 1}`,
      type: eventTypes[Math.floor(Math.random() * eventTypes.length)],
      startAt: startDate.toISOString(),
      endAt: endDate.toISOString(),
      venue: `Venue ${i + 1}`,
      city: cities[Math.floor(Math.random() * cities.length)],
      format: formats[Math.floor(Math.random() * formats.length)],
      capacity: 30 + Math.floor(Math.random() * 170),
      description: `Evento importante para la comunidad BPCC. Oportunidad de networking y aprendizaje.`,
      price: Math.random() > 0.5 ? 0 : 50 + Math.floor(Math.random() * 200),
      tags: ["networking", "educación", "negocios"],
    })
  }

  return events
}

function generateNews(count: number): News[] {
  const news: News[] = []
  const categories = ["Logros", "Alianzas", "Eventos", "Oportunidades", "Sostenibilidad"]

  for (let i = 0; i < count; i++) {
    const publishDate = new Date(2025, Math.floor(Math.random() * 10), Math.floor(Math.random() * 28) + 1)

    news.push({
      id: `news-${i}`,
      title: `Noticia importante ${i + 1}: Alianza estratégica UK-Perú`,
      slug: `noticia-${i + 1}`,
      coverImageUrl: `/placeholder.svg?height=400&width=600&query=business news`,
      publishedAt: publishDate.toISOString().split("T")[0],
      summary: `Resumen de la noticia ${i + 1}. Información relevante sobre logros y oportunidades en la comunidad BPCC.`,
      body: `Contenido completo de la noticia ${i + 1}. Detalles sobre la alianza estratégica entre instituciones británicas y peruanas, impacto en la comunidad y próximos pasos.`,
      categories: [categories[Math.floor(Math.random() * categories.length)]],
      tags: ["bpcc", "uk", "perú", "negocios"],
    })
  }

  return news
}

function generatePublications(count: number): Publication[] {
  const publications: Publication[] = []

  for (let i = 0; i < count; i++) {
    const publishDate = new Date(2025, Math.floor(Math.random() * 10), 1)
    const isRevista = i < 3

    publications.push({
      id: `pub-${i}`,
      title: isRevista ? `Revista Opportunities - Edición ${i + 1}` : `Reporte Económico Trimestral Q${(i % 4) + 1}`,
      type: isRevista ? "Revista" : "Reporte económico",
      publishedAt: publishDate.toISOString().split("T")[0],
      fileUrl: `https://example.com/publications/pub-${i}.pdf`,
      issuuUrl: `https://issuu.com/bpcc/docs/pub-${i}`,
      summary: `${isRevista ? "Revista" : "Reporte"} con información relevante sobre oportunidades y análisis económico.`,
    })
  }

  return publications
}

function generateCommittees(): Committee[] {
  return [
    {
      id: "committee-1",
      name: "Educación",
      description: "Comité enfocado en educación y desarrollo académico",
      members: [
        { id: "cm-1", committeeId: "committee-1", organizationName: "UPC", role: "Presidente" },
        { id: "cm-2", committeeId: "committee-1", organizationName: "Cambridge", role: "Miembro" },
        { id: "cm-3", committeeId: "committee-1", organizationName: "Británico", role: "Miembro" },
      ],
    },
    {
      id: "committee-2",
      name: "Desarrollo sostenible",
      description: "Comité enfocado en sostenibilidad y responsabilidad social",
      members: [
        { id: "cm-4", committeeId: "committee-2", organizationName: "Libélula", role: "Presidente" },
        { id: "cm-5", committeeId: "committee-2", organizationName: "Embajada Británica", role: "Miembro" },
        { id: "cm-6", committeeId: "committee-2", organizationName: "PwC Perú", role: "Miembro" },
      ],
    },
    {
      id: "committee-3",
      name: "Infraestructura",
      description: "Comité enfocado en infraestructura y desarrollo",
      members: [
        { id: "cm-7", committeeId: "committee-3", organizationName: "Mace", role: "Presidente" },
        { id: "cm-8", committeeId: "committee-3", organizationName: "AECOM", role: "Miembro" },
        { id: "cm-9", committeeId: "committee-3", organizationName: "Barzola Asociados", role: "Miembro" },
      ],
    },
  ]
}

function generateBenefits(): Benefit[] {
  return [
    {
      id: "benefit-1",
      title: "Red de líderes y ejecutivos senior",
      description: "Acceso a una red exclusiva de líderes empresariales",
      tAndCUrl: "https://example.com/tc/benefit-1",
      tiers: ["premium_plus", "premium", "institucional"],
    },
    {
      id: "benefit-2",
      title: "Apoyo Embajada Británica",
      description: "Soporte directo de la Embajada Británica para empresas registradas en UK",
      tAndCUrl: "https://example.com/tc/benefit-2",
      tiers: ["premium_plus", "premium"],
    },
    {
      id: "benefit-3",
      title: "Acceso a The Phoenix Club",
      description: "Membresía exclusiva a The Phoenix Club con beneficios especiales",
      tAndCUrl: "https://example.com/tc/benefit-3",
      tiers: ["premium_plus"],
    },
    {
      id: "benefit-4",
      title: "Green Drinks trimestral",
      description: "Eventos de networking Green Drinks cada trimestre",
      tAndCUrl: "https://example.com/tc/benefit-4",
      tiers: ["premium_plus", "premium", "institucional"],
    },
    {
      id: "benefit-5",
      title: "Revista Opportunities",
      description: "Acceso a la revista trimestral Opportunities",
      tAndCUrl: "https://example.com/tc/benefit-5",
      tiers: ["premium_plus", "premium", "institucional"],
    },
    {
      id: "benefit-6",
      title: "Acceso a Comités",
      description: "Participación en comités especializados (Educación, Sostenibilidad, Infraestructura)",
      tAndCUrl: "https://example.com/tc/benefit-6",
      tiers: ["premium_plus", "premium"],
    },
  ]
}

function generatePartners(): Partner[] {
  const partnerNames = [
    "Oxford University",
    "Cambridge University",
    "British Council",
    "UK Trade & Investment",
    "Embajada Británica",
    "ICBC",
    "HSBC Perú",
    "Shell Perú",
    "Unilever",
    "Diageo",
  ]
  const partners: Partner[] = []

  for (let i = 0; i < 10; i++) {
    partners.push({
      id: `partner-${i}`,
      name: partnerNames[i],
      website: `https://${partnerNames[i].toLowerCase().replace(/\s+/g, "")}.com`,
      logoUrl: `/placeholder.svg?height=100&width=200&query=${partnerNames[i]} logo`,
      category: ["académico", "empresa", "embajada"][Math.floor(Math.random() * 3)] as PartnerCategory,
    })
  }

  return partners
}

// Demo users for login
export const demoUsers: User[] = [
  { email: "admin@demo.bpcc", password: "Admin#2025", role: "admin" },
  { email: "pp@demo.bpcc", password: "Member#2025", role: "member", tier: "premium_plus" },
  { email: "p@demo.bpcc", password: "Member#2025", role: "member", tier: "premium" },
]

// Export mock data
export const mockData = {
  // Fijamos los conteos solicitados por el equipo:
  // - 122 socios (marcados como 'active' para que la tarjeta muestre exactamente 122)
  // - 40 eventos anuales
  // - 450 publicaciones
  members: generateMembers(122).map((m) => ({ ...m, status: "active" })),
  events: generateEvents(40),
  news: generateNews(12),
  publications: generatePublications(450),
  committees: generateCommittees(),
  benefits: generateBenefits(),
  partners: generatePartners(),
}
