// Mock athlete data for coach dashboard
export interface Athlete {
  id: number;
  name: string;
  initials: string;
  risk: number;
  streak?: number;
  flagged?: number;
  status: "excellent" | "good" | "warning" | "danger";
  color: "green" | "amber" | "red";
  sport: string;
}

export const MOCK_ATHLETES: Athlete[] = [
  {
    id: 1,
    name: "Maria Jackson",
    initials: "MJ",
    risk: 45,
    streak: 7,
    status: "excellent",
    color: "green",
    sport: "Basketball",
  },
  {
    id: 2,
    name: "Tyler Chen",
    initials: "TC",
    risk: 68,
    flagged: 2,
    status: "warning",
    color: "amber",
    sport: "Soccer",
  },
  {
    id: 3,
    name: "Sarah Kim",
    initials: "SK",
    risk: 78,
    status: "danger",
    color: "red",
    sport: "Volleyball",
  },
  {
    id: 4,
    name: "Alex Rodriguez",
    initials: "AR",
    risk: 52,
    streak: 5,
    status: "good",
    color: "green",
    sport: "Track & Field",
  },
  {
    id: 5,
    name: "Emma Williams",
    initials: "EW",
    risk: 61,
    status: "warning",
    color: "amber",
    sport: "Softball",
  },
  {
    id: 6,
    name: "Jordan Lee",
    initials: "JL",
    risk: 48,
    streak: 10,
    status: "excellent",
    color: "green",
    sport: "Basketball",
  },
];
