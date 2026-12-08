export interface Character {
  id: string;
  name: string;
  actor: string;
  universe: 'Earth-616' | 'Earth-828' | 'Earth-10005';
  team: string;
  role: string;
  bio: string;
  powers: string[];
  accentColor: string;
  stats: {
    strength: number;
    intelligence: number;
    combat: number;
  };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MOVIE_INFO = {
  title: 'AVENGERS: DOOMSDAY',
  releaseDate: '2026-12-18T00:00:00',
  tagline: 'One Will Rule All Worlds.',
  synopsis:
    'As multiversal incursions threaten to collapse reality itself, Victor von Doom emerges from Earth-828 with a devastating plan to reshape the cosmos. Heroes from Earth-616, the Fantastic Four, and the X-Men must forge an uneasy alliance before every timeline is erased.',
  trailerUrl: 'https://www.youtube.com/results?search_query=Avengers+Doomsday+Official+Trailer',
};

export const CHARACTERS: Character[] = [
  {
    id: '1',
    name: 'Doctor Doom',
    actor: 'Robert Downey Jr.',
    universe: 'Earth-828',
    team: 'Latveria',
    role: 'Supreme Sovereign',
    bio: 'A master of both cutting-edge science and forbidden sorcery, Victor von Doom believes only his absolute rule can save the collapsing multiverse.',
    powers: ['Mystic Sorcery', 'Titanium-Alloy Armor', 'Super-Genius Intellect', 'Energy Projection'],
    accentColor: '#2ECC71',
    stats: { strength: 88, intelligence: 100, combat: 92 },
  },
  {
    id: '2',
    name: 'Steve Rogers',
    actor: 'Chris Evans',
    universe: 'Earth-616',
    team: 'Avengers',
    role: 'The First Avenger',
    bio: 'Pulled back into the fray when multiversal fractures threaten the timeline he fought to protect.',
    powers: ['Peak Human Physiology', 'Vibranium Shield Mastery', 'Master Tactician'],
    accentColor: '#3B82F6',
    stats: { strength: 80, intelligence: 85, combat: 98 },
  },
  {
    id: '3',
    name: 'Mister Fantastic',
    actor: 'Pedro Pascal',
    universe: 'Earth-828',
    team: 'Fantastic Four',
    role: 'Team Leader',
    bio: 'Earth-828’s foremost scientific mind, racing against time to stabilize the dimensional bridge between realities.',
    powers: ['Elasticity & Shape-Shifting', 'Multiversal Physics', 'Strategic Leadership'],
    accentColor: '#38BDF8',
    stats: { strength: 75, intelligence: 100, combat: 78 },
  },
  {
    id: '4',
    name: 'Invisible Woman',
    actor: 'Vanessa Kirby',
    universe: 'Earth-828',
    team: 'Fantastic Four',
    role: 'Tactical Protector',
    bio: 'Capable of bending light and generating near-impenetrable psionic force fields to shield her team from Doom’s onslaught.',
    powers: ['Invisibility', 'Psionic Force Fields', 'Shockwave Projection'],
    accentColor: '#38BDF8',
    stats: { strength: 85, intelligence: 88, combat: 84 },
  },
  {
    id: '5',
    name: 'Cyclops',
    actor: 'James Marsden',
    universe: 'Earth-10005',
    team: 'X-Men',
    role: 'Field Commander',
    bio: 'Leading mutantkind into a cross-dimensional war to prevent Earth-10005 from being wiped out in an incursion.',
    powers: ['Concussive Optic Blasts', 'Spatial Geometry Mastery', 'Field Command'],
    accentColor: '#F59E0B',
    stats: { strength: 72, intelligence: 84, combat: 91 },
  },
  {
    id: '6',
    name: 'Thor',
    actor: 'Chris Hemsworth',
    universe: 'Earth-616',
    team: 'Avengers',
    role: 'God of Thunder',
    bio: 'Wielding Stormbreaker across fractured realms to defend Earth-616 against multiversal threats.',
    powers: ['Weather Manipulation', 'Godlike Strength', 'Bifrost Summoning'],
    accentColor: '#3B82F6',
    stats: { strength: 98, intelligence: 72, combat: 95 },
  },
  {
    id: '7',
    name: 'Sam Wilson',
    actor: 'Anthony Mackie',
    universe: 'Earth-616',
    team: 'New Avengers',
    role: 'Captain America',
    bio: 'Uniting a new generation of Earth-616 heroes while navigating uneasy alliances with visitors from parallel worlds.',
    powers: ['Vibranium Flight Suit', 'Shield Combat', 'Aerial Reconnaissance'],
    accentColor: '#3B82F6',
    stats: { strength: 74, intelligence: 82, combat: 90 },
  },
  {
    id: '8',
    name: 'Magneto',
    actor: 'Ian McKellen',
    universe: 'Earth-10005',
    team: 'X-Men',
    role: 'Master of Magnetism',
    bio: 'Forced to stand alongside the X-Men when a threat far greater than humanity targets all mutant timelines.',
    powers: ['Electromagnetic Manipulation', 'Flight', 'Magnetic Force Fields'],
    accentColor: '#F59E0B',
    stats: { strength: 92, intelligence: 90, combat: 86 },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which universe do the Fantastic Four originate from in Avengers: Doomsday?',
    options: ['Earth-616', 'Earth-828', 'Earth-838', 'Earth-10005'],
    correctIndex: 1,
    explanation: 'Reed Richards and the Fantastic Four hail from the retro-futuristic Earth-828.',
  },
  {
    id: 'q2',
    question: 'Who portrays Victor von Doom (Doctor Doom) in Avengers: Doomsday?',
    options: ['Cillian Murphy', 'Mads Mikkelsen', 'Robert Downey Jr.', 'Julian McMahon'],
    correctIndex: 2,
    explanation: 'Robert Downey Jr. returns to the MCU as the iconic Latverian ruler Victor von Doom.',
  },
  {
    id: 'q3',
    question: 'Which universe designation belongs to the classic X-Men roster?',
    options: ['Earth-10005', 'Earth-199999', 'Earth-616', 'Earth-1610'],
    correctIndex: 0,
    explanation: 'Earth-10005 is the home reality of the Fox-era X-Men characters.',
  },
  {
    id: 'q4',
    question: 'What cosmic phenomenon threatens to destroy colliding realities in the Multiverse Saga?',
    options: ['The Snap', 'Incursions', 'The Convergence', 'Nexus Events'],
    correctIndex: 1,
    explanation: 'An Incursion occurs when the boundary between two universes erodes, causing them to collide.',
  },
  {
    id: 'q5',
    question: 'What is the name of the European nation ruled by Doctor Doom?',
    options: ['Sokovia', 'Symkaria', 'Latveria', 'Genosha'],
    correctIndex: 2,
    explanation: 'Victor von Doom is the absolute monarch of Latveria.',
  },
];