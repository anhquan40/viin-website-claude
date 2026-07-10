import { Location } from "@/types";

export const locations: Location[] = [
  { id: "loc-hanoi", city: "Hanoi", country: "Vietnam" },
  { id: "loc-hcmc", city: "Ho Chi Minh City", country: "Vietnam" },
  { id: "loc-danang", city: "Da Nang", country: "Vietnam" },
  { id: "loc-cantho", city: "Can Tho", country: "Vietnam" },
  { id: "loc-hue", city: "Hue", country: "Vietnam" },
  { id: "loc-singapore", city: "Singapore", country: "Singapore" },
  { id: "loc-hongkong", city: "Hong Kong", country: "China" },
  { id: "loc-london", city: "London", country: "United Kingdom" },
  { id: "loc-tokyo", city: "Tokyo", country: "Japan" },
];

export function getLocationById(id: string): Location | undefined {
  return locations.find((l) => l.id === id);
}
