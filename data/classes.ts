
export interface Program {
  id: number;
  name: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  duration: string;
  description: string;
  highlights: string[];
  type: "Strength" | "HIIT" | "Yoga" | "Cardio" | "Pilates";
}

export const programs: Program[] = [
  {
    id: 1,
    name: "Power Strength",
    difficulty: "Advanced",
    duration: "60 min",
    description: "A high-intensity strength training class focusing on compound movements and heavy lifting to build muscle and raw power.",
    highlights: ["Barbell work", "Low reps, high weight", "Core engagement"],
    type: "Strength",
  },
  {
    id: 2,
    name: "Morning Flow Yoga",
    difficulty: "All Levels",
    duration: "45 min",
    description: "Start your day with a grounding vinyasa flow designed to wake up the body and focus the mind.",
    highlights: ["Flexibility", "Breath work", "Mindfulness"],
    type: "Yoga",
  },
  {
    id: 3,
    name: "HIIT Burn",
    difficulty: "Intermediate",
    duration: "30 min",
    description: "High-Intensity Interval Training designed to burn calories and boost metabolism in a short amount of time.",
    highlights: ["Explosive movements", "Cardio conditioning", "Bodyweight exercises"],
    type: "HIIT",
  },
   {
    id: 4,
    name: "Core Blast",
    difficulty: "Beginner",
    duration: "30 min",
    description: "Focus entirely on abdominal and back muscles to improve stability and posture.",
    highlights: ["Mat work", "Stability balls", "Posture correction"],
    type: "Strength",
  },
  {
    id: 5,
    name: "Pilates Reformer",
    difficulty: "Intermediate",
    duration: "50 min",
    description: "Use the reformer machine to lengthen and strengthen muscles with controlled movements.",
    highlights: ["Low impact", "Full body tone", "Joint friendly"],
    type: "Pilates",
  }
];

export interface ClassSession {
  id: number;
  programId: number;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";
  time: string;
  instructor: string;
  studio: string;
  capacity: number;
  enrolled: number;
}

export const schedule: ClassSession[] = [
  {
    id: 101,
    programId: 1, // Power Strength
    day: "Monday",
    time: "06:00 AM",
    instructor: "Alex Martinez",
    studio: "Main Gym Area",
    capacity: 20,
    enrolled: 18,
  },
  {
    id: 102,
    programId: 2, // Morning Flow Yoga
    day: "Monday",
    time: "07:30 AM",
    instructor: "Jessica Lee",
    studio: "Studio B",
    capacity: 15,
    enrolled: 10,
  },
  {
    id: 103,
    programId: 3, // HIIT Burn
    day: "Tuesday",
    time: "05:30 PM",
    instructor: "Marcus Williams",
    studio: "Studio A",
    capacity: 25,
    enrolled: 24, // Nearly full
  },
  {
    id: 104,
    programId: 1, // Power Strength
    day: "Wednesday",
    time: "06:00 PM",
    instructor: "Alex Martinez",
    studio: "Main Gym Area",
    capacity: 20,
    enrolled: 5,
  },
  {
    id: 105,
    programId: 5, // Pilates Reformer
    day: "Thursday",
    time: "08:00 AM",
    instructor: "Sarah Jenkins",
    studio: "Pilates Room",
    capacity: 8,
    enrolled: 8, // Full
  },
   {
    id: 106,
    programId: 2, // Morning Flow Yoga
    day: "Friday",
    time: "07:00 AM",
    instructor: "Jessica Lee",
    studio: "Studio B",
    capacity: 15,
    enrolled: 12,
  },
   {
    id: 107,
    programId: 3, // HIIT Burn
    day: "Saturday",
    time: "10:00 AM",
    instructor: "Marcus Williams",
    studio: "Studio A",
    capacity: 30,
    enrolled: 15,
  },
];
