export const MOCK_DATA = {
  iso27001: {
    label: "ISO 27001 Access Control",
    badge: "Defense",
    badgeColor: "bg-primary/20 text-primary",
    text: `The organization shall implement a formal user registration and de-registration process to enable assignment of access rights. The allocation and use of privileged access rights shall be restricted and strictly controlled. Access rights of all employees and external party users to information and information processing facilities shall be removed upon termination of their employment, contract or agreement, or adjusted upon change. A mandatory review of user access rights shall be conducted at regular intervals not exceeding 90 days.`,
  },
  mgaAml: {
    label: "MGA AML Mandate",
    badge: "iGaming",
    badgeColor: "bg-accent/20 text-accent",
    text: `Licensees must establish and maintain an automated transaction monitoring system capable of identifying suspicious betting patterns, including but not limited to: single deposits exceeding €2,000, rapid sequences of deposits and withdrawals without corresponding gameplay, and gameplay originating from IPs flagged as high-risk jurisdictions. Upon triggering an alert, the system must automatically freeze the account from further withdrawals and generate an Suspicious Activity Report (SAR) draft for the MLRO (Money Laundering Reporting Officer) within 24 hours. The data lineage of the flagged transaction must be preserved immutably for a period of 5 years.`,
  },
  chatLatvian: {
    label: "Latvian",
    flag: "LV",
    text: "Esmu pabeidzis datubāzes migrāciju saskaņā ar ISO prasībām, bet mums vēl jāpārbauda API savienojumi ar jauno CRM.",
  },
  chatFrench: {
    label: "French",
    flag: "FR",
    text: "Le rapport de conformité pour le système de contrôle d'accès est généré, mais le serveur rejette les anciens logs de la semaine dernière.",
  },
  chatSpanish: {
    label: "Spanish",
    flag: "ES",
    text: "Los crupieres han reportado un retraso de 2 segundos en la interfaz del juego. Necesitamos que el equipo de datos revise la latencia de AWS Athena inmediatamente.",
  },
} as const;
