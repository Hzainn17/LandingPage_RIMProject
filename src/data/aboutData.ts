export interface TeamMember {
  id: string;
  badge: string;
  tag: string;
  name: string;
  role: string;
  cutoutSrc?: string;
  width?: number;
  height?: number;
  portraitPositionClass?: string;
  slotNumber?: string;
  isPlaceholder?: boolean;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "alief",
    badge: "TIM PERENCANAAN",
    tag: "#spesialis",
    name: "ALIEF NURUL AKBAR",
    role: "Lead Architect",
    cutoutSrc: "/team/alief-cutout.png",
    width: 548,
    height: 664,
    portraitPositionClass: "inset-0 h-full w-full",
  },
  {
    id: "syifa",
    badge: "TIM PERENCANAAN",
    tag: "#spesialis",
    name: "SYIFA ALFIRA HASANAH",
    role: "Lead Drafter",
    cutoutSrc: "/team/syifa-cutout.png",
    width: 548,
    height: 664,
    portraitPositionClass: "inset-0 h-full w-full",
  },
  {
    id: "nur",
    badge: "TIM PERENCANAAN",
    tag: "#spesialis",
    name: "NURALIYAH MUTHOHAROH",
    role: "Estimator",
    cutoutSrc: "/team/nur-cutout.png",
    width: 548,
    height: 664,
    portraitPositionClass: "inset-0 h-full w-full",
  },
  {
    id: "tim-07",
    badge: "TIM LAPANGAN",
    tag: "#spesialis",
    name: "REZA HARDI",
    role: "Site Supervisor",
    cutoutSrc: "/team/tim-07-cutout.png",
    width: 548,
    height: 664,
    portraitPositionClass: "inset-0 h-full w-full",
  },
  {
    id: "rindi",
    badge: "TIM INTERNAL",
    tag: "#spesialis",
    name: "RINDI EKA PUTRI",
    role: "Admin Project",
    cutoutSrc: "/team/rindi-cutout.png",
    width: 548,
    height: 664,
    portraitPositionClass: "inset-0 h-full w-full",
  },
  {
    id: "hilma",
    badge: "TIM INTERNAL",
    tag: "#spesialis",
    name: "HILMA ZAIN AL MAARIF",
    role: "IT & Admin Perencanaan",
    cutoutSrc: "/team/hilma-cutout.png",
    width: 548,
    height: 664,
    portraitPositionClass: "inset-0 h-full w-full",
  },
  {
    id: "vyra",
    badge: "TIM MARKETING",
    tag: "#spesialis",
    name: "AVYRA MARITZA",
    role: "Digital Marketing",
    cutoutSrc: "/team/vyra-cutout.png",
    width: 548,
    height: 664,
    portraitPositionClass: "inset-0 h-full w-full",
  },
];
