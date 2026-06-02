export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  eventAttended: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "test-001",
    name: "Alexandra Chen",
    role: "Creative Director",
    quote:
      "Stillness Collective has redefined what I thought meditation could be. The spaces they curate are works of art, and the community is unlike anything I have found elsewhere.",
    eventAttended: "Dawn Silence Retreat",
  },
  {
    id: "test-002",
    name: "Marcus Webb",
    role: "Architect",
    quote:
      "As someone who designs spaces for a living, I am in awe of how thoughtfully each gathering is composed. Every detail serves the practice.",
    eventAttended: "Forest Immersion",
  },
  {
    id: "test-003",
    name: "Isabelle Fontaine",
    role: "Wellness Entrepreneur",
    quote:
      "I have attended meditation retreats around the world. Nothing compares to the intimacy and depth of presence I find at these gatherings.",
    eventAttended: "Winter Solstice Gathering",
  },
  {
    id: "test-004",
    name: "Thomas Nakamura",
    role: "Neuroscientist",
    quote:
      "The science is clear on the benefits of group meditation. What sets this community apart is the intentionality behind every element of the experience.",
    eventAttended: "Sound Bath & Stillness",
  },
  {
    id: "test-005",
    name: "Olivia Santos",
    role: "Documentary Filmmaker",
    quote:
      "In a world of constant noise, finding a community that truly values silence is rare and precious. Each gathering feels like a homecoming.",
    eventAttended: "Autumn Stillness Series",
  },
];
