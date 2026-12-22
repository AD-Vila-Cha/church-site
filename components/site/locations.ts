type Service = { day: string; time: string; type: string; comingSoonOnly?: boolean; monthly?: boolean };

export type Transport = {
  modes: ("metro" | "bus")[];
  summary: string;
  details: string;
  timetable?: string;
};

// `publicTransport` folds a generic "nas proximidades" into the parking line; `transport` gets its own row, with the route details behind the card's "Como chegar" toggle.
type Access = { parking: string; publicTransport?: boolean; transport?: Transport };

export type Location = {
  name: string;
  city: string;
  address: string;
  street: string;
  postalCode?: string;
  maps: string;
  access: Access;
  services: Service[];
  mvpOnly?: boolean;
  mvpNote?: string;
};

export const LOCATIONS: Location[] = [
  {
    name: "Vila Chã (Sede)",
    city: "Vila Chã",
    mvpOnly: true,
    address: "R. do Facho 141, 4485-717 Vila Chã",
    street: "R. do Facho 141",
    postalCode: "4485-717",
    maps: "https://www.google.com/maps/search/?api=1&query=Igreja%20Evang%C3%A9lica%20Assembleia%20de%20Deus%20de%20Vila%20Ch%C3%A3&query_place_id=ChIJuV7aWQBDJA0R7eeYOo1JGqc",
    access: {
      parking: "Estacionamento gratuito no local",
      transport: {
        modes: ["metro", "bus"],
        summary: "Metro + autocarro, paragem a 4 min a pé",
        details:
          "Metro até Modivas Sul ou VC Fashion Outlet, depois autocarro Unir 3531 até à paragem Praia de Vila Chã.",
        timetable: "https://paragens.amp.pt/web/horarios_pdf/schedules/UT3/3531.pdf",
      },
    },
    services: [
      { day: "Dom", time: "10:00", type: "Culto de Celebração" },
      { day: "Dom", time: "15:00", type: "Culto de Ceia (1.º domingo do mês)", monthly: true },
    ],
  },
  {
    name: "Vila do Conde",
    city: "Vila do Conde",
    address: "R. Dom João III 70-84, 4480-646 Vila do Conde",
    street: "R. Dom João III 70-84",
    postalCode: "4480-646",
    maps: "https://www.google.com/maps/search/?api=1&query=Igreja%20Evang%C3%A9lica%20Assembleia%20de%20Deus%20de%20Vila%20do%20Conde&query_place_id=ChIJwyoQKoZHJA0RIPDqtzMEmRM",
    access: {
      parking: "Estacionamento nas proximidades",
      publicTransport: true,
    },
    mvpNote: "Aos domingos, celebramos na Sede, em Vila Chã.",
    services: [
      { day: "Qua", time: "20:30", type: "Culto de Estudo Bíblico" },
      { day: "Dom", time: "10:00", type: "Culto de Celebração", comingSoonOnly: true },
      { day: "Dom", time: "15:30", type: "Culto de Celebração", comingSoonOnly: true },
    ],
  },
  {
    name: "Barcelos",
    city: "Barcelos",
    address: "R. Bartolomeu Dias, Ed. Panorâmico, Lj 1, 4750-159 Arcozelo",
    street: "R. Bartolomeu Dias, Ed. Panorâmico, Lj 1",
    postalCode: "4750-159",
    maps: "https://www.google.com/maps/search/?api=1&query=Igreja%20Evang%C3%A9lica%20Assembleia%20de%20Deus%20Barcelos&query_place_id=ChIJoTy1gzhTJA0RCR-mXD420lg",
    access: { parking: "Estacionamento nas proximidades" },
    services: [
      { day: "Qua", time: "15:00", type: "Culto de Estudo Bíblico" },
      { day: "Dom", time: "15:00", type: "Culto de Celebração" },
    ],
  },
];

// One line for the parking row; generic public transport shares its "nas proximidades" wording.
export const accessLabel = ({ parking, publicTransport }: Access) =>
  publicTransport ? "Estacionamento e transportes públicos nas proximidades" : parking;

// Locations and services shown for the current flag state; `comingSoonOnly` services drop out once the MVP is on.
export const visibleLocations = (showMvp: boolean): Location[] =>
  LOCATIONS.filter((loc) => showMvp || !loc.mvpOnly).map((loc) => ({
    ...loc,
    services: loc.services.filter((s) => !showMvp || !s.comingSoonOnly),
  }));
