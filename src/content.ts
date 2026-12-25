export const email = "contact@jontepeiss.de";
export const github = "https://github.com/NLion74";

export type TimelineEntry = {
    name: string;
    url: string;
    field: string;
} & (
    | { start: string; end?: string; expected?: never }
    | { expected: string; start?: never; end?: never }
);

export const experience: TimelineEntry[] = [
    {
        name: "Nordwandhalle",
        url: "https://nordwandhalle.de/",
        field: "System Administration and Web Development",
        start: "2026-05",
    },
    {
        name: "FARN",
        url: "https://www.farn.de/",
        field: "Web Development",
        start: "2025-07",
    },
    {
        name: "Sambus",
        url: "https://sambus.de/",
        field: "IT Infrastructure Intern",
        start: "2025-02",
        end: "2025-02",
    },
    {
        name: "Freelance work",
        url: "mailto:" + email,
        field: "Web and Software Development",
        start: "2024-10",
    },
    {
        name: "GitHub",
        url: github,
        field: "Open-source projects as NLion74",
        start: "2022",
    },
];

export const education: TimelineEntry[] = [
    {
        name: "IGS Buxtehude",
        url: "https://www.gesamtschule-buxtehude.de/",
        field: "Abitur",
        expected: "2027",
    },
    {
        name: "Universität Rostock",
        url: "https://www.uni-rostock.de/studium/studienorientierung/juniorstudium/",
        field: "Juniorstudium - Imperative Programmierung",
        start: "2026-03",
        end: "2026-06",
    },
    {
        name: "DESY",
        url: "https://www.desy.de/elb_akademie/",
        field: "ELB-Akademie",
        start: "2025-02-28",
        end: "2026-06",
    },
];

export const projects = [
    {
        name: "arch-manwarn",
        repo: "arch-manwarn",
        language: "Rust",
        description:
            "Arch News Reader and Update Blocking Tool for Arch Linux.",
    },
    {
        name: "SocialAnimal",
        repo: "SocialAnimal",
        language: "TypeScript",
        description:
            "A self-hosted app for sharing calendars with friends, family and partners.",
    },
    {
        name: "ICS-WebUntis",
        repo: "ics-webuntis",
        language: "TypeScript",
        description:
            "SyncEngine for students to sync their WebUntis timetable with their calendar.",
    },
    {
        name: "Meuron",
        repo: "Meuron",
        language: "Rust",
        description:
            "A modular neural network library for training simple neural networks in Rust.",
    },
];
