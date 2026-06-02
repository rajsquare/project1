export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  availableSeats: number;
  totalSeats: number;
  duration: string;
  description: string;
  type: "upcoming" | "past";
  attendance?: number;
  testimonials?: { name: string; quote: string }[];
}

export const upcomingEvents: Event[] = [
  {
    id: "evt-001",
    title: "Dawn Silence Retreat",
    date: "2025-03-15",
    location: "The Glass Pavilion, Hudson Valley",
    availableSeats: 4,
    totalSeats: 12,
    duration: "3 hours",
    description:
      "A guided morning session in our glass-walled pavilion overlooking the Hudson River. Experience the transition from darkness to light through breathwork and seated meditation.",
    type: "upcoming",
  },
  {
    id: "evt-002",
    title: "Sound Bath & Stillness",
    date: "2025-03-22",
    location: "The Stone Chapel, Brooklyn",
    availableSeats: 8,
    totalSeats: 20,
    duration: "2 hours",
    description:
      "Crystal singing bowls and ambient tones guide you into profound stillness within a restored 19th-century chapel. Suitable for all experience levels.",
    type: "upcoming",
  },
  {
    id: "evt-003",
    title: "Forest Immersion",
    date: "2025-04-05",
    location: "Whispering Pines, Catskills",
    availableSeats: 6,
    totalSeats: 8,
    duration: "Full day",
    description:
      "A full-day silent retreat among ancient pines. Walking meditation, seated practice, and a mindful shared meal prepared by our resident chef.",
    type: "upcoming",
  },
  {
    id: "evt-004",
    title: "Moonlight Meditation",
    date: "2025-04-12",
    location: "Rooftop Garden, Manhattan",
    availableSeats: 10,
    totalSeats: 15,
    duration: "90 minutes",
    description:
      "Practice under the open sky on our curated rooftop garden. A rare opportunity to find stillness above the city with panoramic views and guided visualization.",
    type: "upcoming",
  },
];

export const pastEvents: Event[] = [
  {
    id: "evt-past-001",
    title: "Winter Solstice Gathering",
    date: "2024-12-21",
    location: "The Glass Pavilion, Hudson Valley",
    availableSeats: 0,
    totalSeats: 12,
    duration: "4 hours",
    description:
      "A ceremonial gathering marking the longest night. Candlelit meditation, intention setting, and communal silence.",
    type: "past",
    attendance: 12,
    testimonials: [
      {
        name: "Sarah M.",
        quote:
          "The most profound collective silence I have ever experienced. The space between breaths felt infinite.",
      },
    ],
  },
  {
    id: "evt-past-002",
    title: "Ocean Breath Workshop",
    date: "2024-11-10",
    location: "Shoreline Studio, Montauk",
    availableSeats: 0,
    totalSeats: 10,
    duration: "3 hours",
    description:
      "Pranayama and meditation with the rhythmic soundtrack of Atlantic waves. A transformative breathwork experience.",
    type: "past",
    attendance: 10,
    testimonials: [
      {
        name: "James K.",
        quote:
          "I arrived scattered and left completely whole. The ocean became my breath.",
      },
    ],
  },
  {
    id: "evt-past-003",
    title: "Autumn Stillness Series",
    date: "2024-10-15",
    location: "The Stone Chapel, Brooklyn",
    availableSeats: 0,
    totalSeats: 20,
    duration: "2 hours",
    description:
      "The final session of our autumn series exploring impermanence through guided meditation and contemplative practices.",
    type: "past",
    attendance: 18,
    testimonials: [
      {
        name: "Elena R.",
        quote:
          "Each session built upon the last. By the final gathering, the silence felt like coming home.",
      },
    ],
  },
  {
    id: "evt-past-004",
    title: "Equinox Balance Retreat",
    date: "2024-09-22",
    location: "Zen Garden, Connecticut",
    availableSeats: 0,
    totalSeats: 8,
    duration: "Full day",
    description:
      "A day of balance practices marking the autumn equinox. Tai chi, seated meditation, and mindful movement in a traditional Japanese garden.",
    type: "past",
    attendance: 8,
    testimonials: [
      {
        name: "David L.",
        quote:
          "Finding balance is not about standing still. This retreat taught me that equilibrium lives in motion.",
      },
    ],
  },
];

export const allEvents: Event[] = [...upcomingEvents, ...pastEvents];
