import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  RotateCcw, 
  Undo2, 
  Play, 
  Pause, 
  Plus, 
  ChevronRight, 
  Trash2, 
  Clock, 
  ArrowLeftRight, 
  Sparkles, 
  User, 
  Check, 
  Copy, 
  Share2, 
  Volume2, 
  VolumeX,
  PlusCircle,
  TrendingUp,
  Award
} from 'lucide-react';
import { AFL_TEAMS } from './teams';
import { AFLTeam, ScoringEvent, ScoreType, TeamScoreState } from './types';

// Pre-loaded top players for each team for rich interactive utility
const TEAM_PLAYERS: { [teamId: string]: string[] } = {
  adelaide: ['Taylor Walker', 'Izak Rankine', 'Darcy Fogarty', 'Jordan Dawson', 'Ben Keays'],
  brisbane: ['Lachie Neale', 'Joe Daniher', 'Charlie Cameron', 'Cam Rayner', 'Hugh McCluggage'],
  carlton: ['Charlie Curnow', 'Harry McKay', 'Patrick Cripps', 'Sam Walsh', 'Jacob Weitering'],
  collingwood: ['Nick Daicos', 'Jordan De Goey', 'Bobby Hill', 'Jamie Elliott', 'Scott Pendlebury'],
  essendon: ['Zach Merrett', 'Kyle Langford', 'Sam Durham', 'Jake Stringer', 'Ben McKay'],
  fremantle: ['Caleb Serong', 'Andrew Brayshaw', 'Jye Amiss', 'Luke Jackson', 'Nat Fyfe'],
  geelong: ['Jeremy Cameron', 'Tom Hawkins', 'Patrick Dangerfield', 'Tyson Stengle', 'Max Holmes'],
  goldcoast: ['Matt Rowell', 'Noah Anderson', 'Ben King', 'Jack Lukosius', 'Sam Flanders'],
  gws: ['Toby Greene', 'Jesse Hogan', 'Tom Green', 'Stephen Coniglio', 'Josh Kelly'],
  hawthorn: ['James Sicily', 'Will Day', 'Luke Breust', 'Jack Ginnivan', 'Mitch Lewis'],
  melbourne: ['Christian Petracca', 'Clayton Oliver', 'Max Gawn', 'Bayley Fritsch', 'Kysaiah Pickett'],
  northmelbourne: ['Nick Larkey', 'Harry Sheezel', 'Luke Davies-Uniacke', 'George Wardlaw', 'Paul Curtis'],
  portadelaide: ['Connor Rozee', 'Zak Butters', 'Jason Horne-Francis', 'Todd Marshall', 'Mitch Georgiades'],
  richmond: ['Dustin Martin', 'Shai Bolton', 'Tom Lynch', 'Daniel Rioli', 'Tim Taranto'],
  stkilda: ['Rowan Marshall', 'Jack Sinclair', 'Mitch Owens', 'Max King', 'N. Wanganeen-Milera'],
  sydney: ['Isaac Heeney', 'Errol Gulden', 'Chad Warner', 'Tom Papley', 'Brodie Grundy'],
  westcoast: ['Harley Reid', 'Oscar Allen', 'Liam Ryan', 'Tim Kelly', 'Jake Waterman'],
  westernbulldogs: ['Marcus Bontempelli', 'J. Ugle-Hagan', 'Cody Weightman', 'Adam Treloar', 'Tom Liberatore']
};

// Standardised shields / crest patterns for AFL Teams to guarantee 100% offline reliability
function TeamLogo({ teamId, className = "w-10 h-10" }: { teamId?: string; className?: string }) {
  const [imgError, setImgError] = useState<boolean>(false);
  const lastTeamId = useRef<string | undefined>(teamId);

  if (lastTeamId.current !== teamId) {
    lastTeamId.current = teamId;
    if (imgError) {
      setImgError(false);
    }
  }

  if (!teamId) return null;

  const team = AFL_TEAMS.find(t => t.id === teamId);
  if (team?.logoUrl && !imgError) {
    // Proxy squiggle.com.au images to bypass WordPress hotlink protection
    const finalUrl = team.logoUrl.includes('squiggle.com.au')
      ? `https://images.weserv.nl/?url=${encodeURIComponent(team.logoUrl.replace(/^https?:\/\//, ''))}&w=80&h=80&fit=contain`
      : team.logoUrl;

    return (
      <img
        src={finalUrl}
        alt={`${team.name} Logo`}
        className={`${className} object-contain`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
      />
    );
  }

  switch (teamId) {
    case 'adelaide': // Navy background, red curves, gold V-shape collar
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ade-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#001833" />
              <stop offset="100%" stopColor="#002B5C" />
            </linearGradient>
            <linearGradient id="ade-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE033" />
              <stop offset="100%" stopColor="#FFD200" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#ade-bg)" />
          <path d="M15,15 C35,35 35,65 15,85" stroke="#E31937" strokeWidth="8" strokeLinecap="round" />
          <path d="M85,15 C65,35 65,65 85,85" stroke="#E31937" strokeWidth="8" strokeLinecap="round" />
          <path d="M30,12 L50,68 L70,12" stroke="url(#ade-gold)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="#FFD200" strokeWidth="1.5" opacity="0.3" fill="none" />
        </svg>
      );
    case 'brisbane': // Maroon background, gold crest representation
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bris-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#55002C" />
              <stop offset="100%" stopColor="#730040" />
            </linearGradient>
            <linearGradient id="bris-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE14D" />
              <stop offset="100%" stopColor="#FFD200" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#bris-bg)" />
          <path d="M50,15 L85,50 L50,85 L15,50 Z" stroke="url(#bris-gold)" strokeWidth="5.5" fill="#002B5C" fillOpacity="0.45" strokeLinejoin="round" />
          <path d="M45,35 C48,32 55,32 58,35 C64,40 64,48 58,53 C52,58 48,55 46,62 L54,62" stroke="url(#bris-gold)" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <circle cx="50" cy="65" r="3" fill="url(#bris-gold)" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1" opacity="0.25" fill="none" />
        </svg>
      );
    case 'carlton': // Navy with bold classic stylized white CFC monogram
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="carl-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#010F1D" />
              <stop offset="100%" stopColor="#031A30" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#carl-bg)" />
          <circle cx="50" cy="50" r="38" stroke="white" strokeWidth="2.5" strokeDasharray="3 3" opacity="0.7" />
          <path d="M35,35 C40,30 55,28 65,33" stroke="white" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M33,50 C33,38 43,36 50,36" stroke="white" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <text x="50" y="64" fill="white" fontSize="36" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" letterSpacing="-2">CFC</text>
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1" opacity="0.2" fill="none" />
        </svg>
      );
    case 'collingwood': // Black & White stripes
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="white" stroke="#000" strokeWidth="1.5" />
          <rect x="16" y="6" width="12" height="88" fill="black" />
          <rect x="44" y="6" width="12" height="88" fill="black" />
          <rect x="72" y="6" width="12" height="88" fill="black" />
          <circle cx="50" cy="50" r="22" fill="#000" stroke="white" strokeWidth="3" />
          <path d="M42,50 C42,40 58,40 58,50" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M45,55 L55,55" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
        </svg>
      );
    case 'essendon': // Black background, red diagonal sash
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ess-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#111111" />
              <stop offset="100%" stopColor="#252525" />
            </linearGradient>
            <linearGradient id="ess-red" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D81E26" />
              <stop offset="100%" stopColor="#B31218" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#ess-bg)" />
          <path d="M5,80 L20,95 L95,20 L80,5 Z" fill="url(#ess-red)" />
          <path d="M35,46 L50,30 L65,46 L50,42 Z" fill="white" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="#D81E26" strokeWidth="1.5" opacity="0.3" fill="none" />
        </svg>
      );
    case 'fremantle': // Purple with three white chevrons
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="fre-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B0E35" />
              <stop offset="100%" stopColor="#2D1954" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#fre-bg)" />
          <path d="M22,25 L50,53 L78,25" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22,40 L50,68 L78,40" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22,55 L50,83 L78,55" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1" opacity="0.25" fill="none" />
        </svg>
      );
    case 'geelong': // Blue & White horizontal hoops
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gee-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B2545" />
              <stop offset="100%" stopColor="#1C3C63" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#gee-bg)" />
          <rect x="6" y="16" width="88" height="10" rx="1.5" fill="white" />
          <rect x="6" y="38" width="88" height="10" rx="1.5" fill="white" />
          <rect x="6" y="60" width="88" height="10" rx="1.5" fill="white" />
          <circle cx="50" cy="50" r="16" fill="url(#gee-bg)" stroke="white" strokeWidth="2.5" />
          <path d="M42,48 C42,42 58,42 58,48 C58,54 48,52 50,58" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1" opacity="0.3" fill="none" />
        </svg>
      );
    case 'goldcoast': // Red background with yellow sweeping 'SUNS' wave
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gc-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C81018" />
              <stop offset="100%" stopColor="#E11B22" />
            </linearGradient>
            <linearGradient id="gc-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE14D" />
              <stop offset="100%" stopColor="#FFD200" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#gc-bg)" />
          <circle cx="50" cy="50" r="30" stroke="url(#gc-gold)" strokeWidth="5.5" fill="none" />
          <text x="50" y="58" fill="url(#gc-gold)" fontSize="26" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" fontStyle="italic">GC</text>
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1" opacity="0.25" fill="none" />
        </svg>
      );
    case 'gws': // Charcoal & Orange divided with large White G
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="gws-orange" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D9580D" />
              <stop offset="100%" stopColor="#FC6C14" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="#2E2E2E" />
          <path d="M50,0 C77.6,0 100,22.4 100,50 C100,77.6 77.6,100 50,100 Z" fill="url(#gws-orange)" />
          <path d="M62,28 C50,18 33,26 31,44 C27,62 40,76 58,73 C69,71 71,56 58,56 L50,56" stroke="white" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1" opacity="0.25" fill="none" />
        </svg>
      );
    case 'hawthorn': // Brown and Gold vertical stripes
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="haw-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#301402" />
              <stop offset="100%" stopColor="#4D2004" />
            </linearGradient>
            <linearGradient id="haw-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF23E" />
              <stop offset="100%" stopColor="#FBDB0C" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#haw-bg)" />
          <rect x="18" y="6" width="13" height="88" rx="1.5" fill="url(#haw-gold)" />
          <rect x="44" y="6" width="13" height="88" rx="1.5" fill="url(#haw-gold)" />
          <rect x="70" y="6" width="13" height="88" rx="1.5" fill="url(#haw-gold)" />
          <circle cx="50" cy="50" r="18" fill="url(#haw-bg)" stroke="url(#haw-gold)" strokeWidth="3" />
          <path d="M43,47 L57,47 L50,40 Z" fill="url(#haw-gold)" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1" opacity="0.2" fill="none" />
        </svg>
      );
    case 'melbourne': // Navy with Red V yoke
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="mel-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#050C17" />
              <stop offset="100%" stopColor="#0F1E36" />
            </linearGradient>
            <linearGradient id="mel-red" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E2252C" />
              <stop offset="100%" stopColor="#CC202A" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#mel-bg)" />
          <path d="M12,18 L50,65 L88,18 H98 L51,84 H49 L2,18 Z" fill="url(#mel-red)" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1.5" opacity="0.25" fill="none" />
        </svg>
      );
    case 'northmelbourne': // Royal Blue & White stripes
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="nm-blue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#003D7A" />
              <stop offset="100%" stopColor="#0054A4" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="white" stroke="url(#nm-blue)" strokeWidth="1.5" />
          <rect x="18" y="6" width="13" height="88" fill="url(#nm-blue)" />
          <rect x="44" y="6" width="13" height="88" fill="url(#nm-blue)" />
          <rect x="70" y="6" width="13" height="88" fill="url(#nm-blue)" />
          <circle cx="50" cy="50" r="16" fill="url(#nm-blue)" stroke="white" strokeWidth="2.5" />
          <path d="M44,45 L50,32 L56,45 Z" fill="white" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
        </svg>
      );
    case 'portadelaide': // Black background, Teal V chevron, White secondary V-top
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="port-teal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#009EA8" />
              <stop offset="100%" stopColor="#008A97" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="#121212" />
          <path d="M14,14 L50,62 L86,14" stroke="url(#port-teal)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19,10 L50,52 L81,10" stroke="white" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1" opacity="0.25" fill="none" />
        </svg>
      );
    case 'richmond': // Black with Gold diagonal sash
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="rich-gold" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFE033" />
              <stop offset="100%" stopColor="#FED102" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="#111111" />
          <path d="M5,80 L20,95 L95,20 L80,5 Z" fill="url(#rich-gold)" />
          <path d="M30,55 L45,51 L33,46 Z" fill="url(#rich-gold)" />
          <path d="M70,45 L55,41 L67,36 Z" fill="black" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="url(#rich-gold)" strokeWidth="1.5" opacity="0.3" fill="none" />
        </svg>
      );
    case 'stkilda': // Red background, Black-White-Red vertical stripes
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="stk-red" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E31B23" />
              <stop offset="100%" stopColor="#C4131A" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="white" stroke="#111" strokeWidth="1" />
          <path d="M0,0 L33,0 V100 H0 Z" fill="url(#stk-red)" />
          <path d="M67,0 H100 V100 H67 Z" fill="black" />
          <circle cx="50" cy="50" r="32" fill="white" stroke="black" strokeWidth="3" />
          <path d="M42,50 H58 M50,42 V58" stroke="black" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
        </svg>
      );
    case 'sydney': // Red with white Opera House / Swans chevrons
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="syd-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#BD1A13" />
              <stop offset="100%" stopColor="#E1251B" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#syd-bg)" />
          <path d="M12,80 L35,28 L50,80 L65,28 L88,80 Z" fill="white" />
          <path d="M25,80 L50,42 L75,80 Z" fill="url(#syd-bg)" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1" opacity="0.3" fill="none" />
        </svg>
      );
    case 'westcoast': // Blue with yellow swoop representing eagle
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="wce-blue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#001F5C" />
              <stop offset="100%" stopColor="#002C80" />
            </linearGradient>
            <linearGradient id="wce-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFC82E" />
              <stop offset="100%" stopColor="#F2A900" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#wce-blue)" />
          <path d="M15,48 C25,24 68,22 86,48 C66,57 33,52 15,48 Z" fill="url(#wce-gold)" />
          <path d="M36,43 C46,31 76,33 86,48 C56,48 43,45 36,43 Z" fill="url(#wce-blue)" />
          <circle cx="54" cy="33" r="3" fill="url(#wce-gold)" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1" opacity="0.25" fill="none" />
        </svg>
      );
    case 'westernbulldogs': // Blue with red and white horizontal hoops
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bulldog-blue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#003D82" />
              <stop offset="100%" stopColor="#00509F" />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="white" stopOpacity="0.45"/>
              <stop offset="50%" stopColor="white" stopOpacity="0.0"/>
            </linearGradient>
          </defs>
          <rect width="100" height="100" rx="50" fill="url(#bulldog-blue)" />
          <rect x="5" y="30" width="90" height="11" rx="1.5" fill="#E1251B" />
          <rect x="5" y="52" width="90" height="11" rx="1.5" fill="white" />
          <circle cx="50" cy="50" r="50" fill="url(#gloss)" pointerEvents="none" />
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="1.5" opacity="0.3" fill="none" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="100" height="100" rx="50" fill="#475569" />
          <text x="50" y="58" fill="white" fontSize="24" textAnchor="middle" fontWeight="bold">?</text>
        </svg>
      );
  }
}

// Acronym lookup helper for clean sports-broadcast fit
function getAbbreviation(teamId: string, teamName: string): string {
  const overrides: Record<string, string> = {
    adelaide: 'ADE',
    brisbane: 'BRIS',
    carlton: 'CARL',
    collingwood: 'COL',
    essendon: 'ESS',
    fremantle: 'FRE',
    geelong: 'GEEL',
    goldcoast: 'GC',
    gws: 'GWS',
    hawthorn: 'HAW',
    melbourne: 'MELB',
    northmelbourne: 'NM',
    portadelaide: 'PORT',
    richmond: 'RICH',
    stkilda: 'STK',
    sydney: 'SYD',
    westcoast: 'WCE',
    westernbulldogs: 'WB'
  };
  return overrides[teamId] || teamName.substring(0, 4).toUpperCase();
}

// Chronological Score progressive Margin tracker graph ("Score Worm")
function ScoreWorm({ events, team1, team2, team1Id, team2Id }: { 
  events: ScoringEvent[]; 
  team1: AFLTeam; 
  team2: AFLTeam; 
  team1Id: string; 
  team2Id: string; 
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Reconstruct chronological progression from scoring events
  const chronological = [...events].reverse();
  
  let t1CurrentVal = 0;
  let t2CurrentVal = 0;
  
  const progression = [{
    quarter: 1,
    time: '00:00',
    t1: 0,
    t2: 0,
    margin: 0,
    absoluteSeconds: 0,
    label: 'Start'
  }];
  
  chronological.forEach(e => {
    if (e.teamId === team1Id) {
      t1CurrentVal += e.points;
    } else if (e.teamId === team2Id) {
      t2CurrentVal += e.points;
    }
    const abs = e.absoluteSeconds ?? 0;
    progression.push({
      quarter: e.quarter,
      time: e.timestamp,
      t1: t1CurrentVal,
      t2: t2CurrentVal,
      margin: t1CurrentVal - t2CurrentVal, // positive = t1 lead, negative = t2 lead
      absoluteSeconds: abs,
      label: `Q${e.quarter} ${e.timestamp}`
    });
  });

  const margins = progression.map(p => p.margin);
  const maxMargin = Math.max(12, ...margins.map(Math.abs));
  
  // Responsive / Aspect-Ratio SVG sizing
  const width = 600;
  const height = 150;
  const paddingX = 25; // Narrower padding to give more timeline space
  const paddingY = 25;
  
  const maxTime = Math.max(1, progression[progression.length - 1].absoluteSeconds);

  const getX = (index: number) => {
    if (progression.length <= 1) return paddingX;
    const absSec = progression[index].absoluteSeconds;
    // Layout proportion to the time elapsed
    return paddingX + (absSec / maxTime) * (width - 2 * paddingX);
  };
  
  const getY = (val: number) => {
    const midY = height / 2;
    const scale = (height / 2 - paddingY) / maxMargin;
    return midY - val * scale;
  };

  const linePathPoints = progression.map((p, i) => `${getX(i)},${getY(p.margin)}`).join(' ');

  return (
    <div id="live-score-worm-card" className="mt-6 p-4 bg-slate-900 border border-slate-800 rounded-xl relative shadow-inner overflow-hidden select-none">
      <div className="flex justify-between items-center mb-4 pb-1 border-b border-slate-800/80">
        <span className="text-xs font-extrabold text-white flex items-center gap-1.5 uppercase font-mono tracking-wider">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
          Live score worm graph
        </span>
      </div>

      <div className="relative pt-6 pb-6 pl-16">
        {/* Top Half (Home Team) Left Accent - ALWAYS visible */}
        <div className="absolute left-2.5 top-[25%] -translate-y-1/2 flex flex-col items-center gap-1 select-none pointer-events-none">
          <TeamLogo teamId={team1Id} className="w-6.5 h-6.5 rounded-md border border-slate-700 bg-slate-950 p-0.5 shadow-md" />
          <span className="text-[8px] font-extrabold font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-100 uppercase tracking-widest leading-none text-center truncate max-w-[54px] border-l-2" style={{ borderLeftColor: team1?.primaryColor || '#fbbf24' }}>
            {getAbbreviation(team1Id, team1?.name || 'HOME')}
          </span>
        </div>

        {/* Bottom Half (Away Team) Left Accent - ALWAYS visible */}
        <div className="absolute left-2.5 top-[75%] -translate-y-1/2 flex flex-col items-center gap-1 select-none pointer-events-none">
          <TeamLogo teamId={team2Id} className="w-6.5 h-6.5 rounded-md border border-slate-700 bg-slate-950 p-0.5 shadow-md" />
          <span className="text-[8px] font-extrabold font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-100 uppercase tracking-widest leading-none text-center truncate max-w-[54px] border-l-2" style={{ borderLeftColor: team2?.primaryColor || '#ffffff' }}>
            {getAbbreviation(team2Id, team2?.name || 'AWAY')}
          </span>
        </div>

        {events.length === 0 ? (
          <div className="h-28 flex flex-col items-center justify-center text-center p-3 border border-dashed border-slate-800 bg-slate-950/20 rounded-lg">
            <TrendingUp className="w-5 h-5 text-slate-600 mb-1" strokeWidth={2.5} />
            <p className="text-[10px] text-slate-300 font-semibold font-mono uppercase tracking-wider">No score record yet</p>
            <p className="text-[8.5px] text-slate-500 font-mono mt-0.5">Kicking goals and behinds generates a live proportional leading worm line.</p>
          </div>
        ) : (
          <div>
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto select-none overflow-visible">
              {/* Middle Zero axis (even score) */}
              <line 
                x1={paddingX} 
                y1={getY(0)} 
                x2={width - paddingX} 
                y2={getY(0)} 
                stroke="#334155" 
                strokeWidth="2" 
                strokeDasharray="4 4" 
              />
              
              {/* Lead guide grids */}
              <line 
                x1={paddingX} 
                y1={getY(Math.round(maxMargin / 2))} 
                x2={width - paddingX} 
                y2={getY(Math.round(maxMargin / 2))} 
                stroke="#1e293b" 
                strokeWidth="1" 
                strokeDasharray="2 2" 
              />
              <line 
                x1={paddingX} 
                y1={getY(-Math.round(maxMargin / 2))} 
                x2={width - paddingX} 
                y2={getY(-Math.round(maxMargin / 2))} 
                stroke="#1e293b" 
                strokeWidth="1" 
                strokeDasharray="2 2" 
              />

              {/* Silhouette Contrast Line (Underneath) */}
              {progression.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#020617"
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={linePathPoints}
                  opacity="0.9"
                />
              )}

              {/* Glowing Ambient Aura */}
              {progression.length > 1 && (
                <polyline
                  fill="none"
                  stroke="url(#worm-color-gradient)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.45"
                  points={linePathPoints}
                  className="blur-[2.5px]"
                />
              )}

              {/* Foreground Actual High-Contrast Worm Line */}
              {progression.length > 1 && (
                <polyline
                  fill="none"
                  stroke="url(#worm-color-gradient)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={linePathPoints}
                />
              )}

              {/* Custom SVG gradients for multi team coloring - Bright mapped values */}
              <defs>
                <linearGradient id="worm-color-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={getWormColor(team1)} />
                  <stop offset="50%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor={getWormColor(team2)} />
                </linearGradient>
              </defs>

              {/* Node dots targeting individual events - appearing only on hover */}
              {progression.map((p, i) => {
                const cx = getX(i);
                const cy = getY(p.margin);
                const isHovered = hoveredIdx === i;
                
                return (
                  <g key={`prog-node-${i}`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="14"
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(i)}
                      onMouseLeave={() => setHoveredIdx(null)}
                    />
                    {isHovered && (
                      <>
                        {/* Shadow Dot */}
                        <circle
                          cx={cx}
                          cy={cy}
                          r="8"
                          fill="#020617"
                          className="pointer-events-none transition-all duration-150 animate-fade-in"
                        />
                        {/* Foreground Glowing Dot */}
                        <circle
                          cx={cx}
                          cy={cy}
                          r="6"
                          fill={p.margin > 0 ? getWormColor(team1) : p.margin < 0 ? getWormColor(team2) : "#94a3b8"}
                          stroke="#0f172a"
                          strokeWidth="1.5"
                          className="pointer-events-none transition-all duration-150 animate-fade-in"
                        />
                      </>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* HUD dynamic overlay on hover showing scores */}
            {hoveredIdx !== null && progression[hoveredIdx] && (
              <div 
                className="absolute bg-slate-950/95 text-white p-2.5 rounded border border-slate-800 text-[10px] font-mono shadow-2xl pointer-events-none transition-all duration-150 z-20 flex flex-col space-y-0.5 min-w-[124px]"
                style={{
                  left: `${Math.min(76, Math.max(2, (progression[hoveredIdx].absoluteSeconds / maxTime) * 100))}%`,
                  top: '15%'
                }}
              >
                <p className="font-extrabold text-yellow-400 border-b border-white/10 pb-1 mb-1 flex items-center justify-between gap-3 text-[9px] uppercase">
                  <span>{progression[hoveredIdx].label}</span>
                  <span className="px-1 py-0.5 bg-slate-800 rounded text-white text-[8px] font-bold">
                    {progression[hoveredIdx].margin > 0 ? `+${progression[hoveredIdx].margin}` : progression[hoveredIdx].margin}
                  </span>
                </p>
                <p className="text-slate-300 flex justify-between">
                  <span>{getAbbreviation(team1Id, team1?.name)}:</span> <span className="font-bold text-white pr-0.5">{progression[hoveredIdx].t1}</span>
                </p>
                <p className="text-slate-300 flex justify-between">
                  <span>{getAbbreviation(team2Id, team2?.name)}:</span> <span className="font-bold text-white pr-0.5">{progression[hoveredIdx].t2}</span>
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Helper to retrieve standard AFL broadcast 3-letter abbreviations for tight scoreboards and notch widgets
const getTeamAbbrev = (teamId?: string): string => {
  if (!teamId) return '---';
  const abbrevs: Record<string, string> = {
    adelaide: 'ADE',
    brisbane: 'BRI',
    carlton: 'CAR',
    collingwood: 'COL',
    essendon: 'ESS',
    fremantle: 'FRE',
    geelong: 'GEE',
    goldcoast: 'GC',
    gws: 'GWS',
    hawthorn: 'HAW',
    melbourne: 'MEL',
    northmelbourne: 'NM',
    portadelaide: 'POR',
    richmond: 'RIC',
    stkilda: 'STK',
    sydney: 'SYD',
    westcoast: 'WCE',
    westernbulldogs: 'WB'
  };
  return abbrevs[teamId] || teamId.substring(0, 3).toUpperCase();
};

// Help map dark team primary colors to brighter, visible colors on dark background
const getWormColor = (team?: { id: string; primaryColor: string; secondaryColor: string }): string => {
  if (!team) return '#fbbf24';
  
  // If the team's primary color is black or very dark, use a brightened secondary color or specialized bright hexes
  const darkTeams = ['collingwood', 'essendon', 'richmond', 'portadelaide', 'carlton', 'melbourne', 'geelong', 'adelaide'];
  if (darkTeams.includes(team.id)) {
    if (team.secondaryColor && team.secondaryColor.toUpperCase() !== '#FFFFFF' && team.secondaryColor.toUpperCase() !== '#FFF') {
      return team.secondaryColor;
    }
    // Specially handcrafted high-contrast glowing replacements for dark-clashed teams
    if (team.id === 'collingwood') return '#cbd5e1'; // elegant bright silver/white
    if (team.id === 'carlton') return '#38bdf8'; // vivid light blue
    if (team.id === 'melbourne') return '#f43f5e'; // bright watermelon-red
    if (team.id === 'geelong') return '#60a5fa'; // vibrant cornflower blue
    if (team.id === 'adelaide') return '#fbbf24'; // bright yellow gold
  }
  return team.primaryColor;
};

// Custom interactive Team Selector to display official logos beside team names inside selection buttons
function CustomTeamSelect({
  id,
  selectedId,
  onChange,
  excludeId,
  placeholder = "-- select team --"
}: {
  id: string;
  selectedId: string;
  onChange: (value: string) => void;
  excludeId?: string;
  placeholder?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedTeam = AFL_TEAMS.find((t) => t.id === selectedId);

  return (
    <div className="relative w-full" ref={containerRef}>
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-white border border-slate-300 text-slate-800 py-2.5 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-sm font-semibold shadow-sm transition hover:bg-slate-50 text-left min-h-[44px]"
      >
        <span className="flex items-center gap-2.5 min-w-0 flex-1">
          {selectedTeam ? (
            <>
              <TeamLogo teamId={selectedTeam.id} className="w-7 h-7 rounded-full border border-slate-200 bg-white p-0.5 shadow-sm shrink-0" />
              <span className="text-slate-800 font-bold truncate min-w-0 text-xs sm:text-sm">
                {selectedTeam.name} <span className="text-xs text-slate-400 font-normal hidden sm:inline">({selectedTeam.nickname})</span>
              </span>
            </>
          ) : (
            <span className="text-slate-400 font-normal text-xs sm:text-sm">{placeholder}</span>
          )}
        </span>
        <span className="text-slate-400 shrink-0">
          <svg className={`w-4 h-4 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
 
      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 max-h-60 overflow-y-auto bg-white border border-slate-200 rounded-lg shadow-2xl divide-y divide-slate-100 py-1 font-sans">
          {AFL_TEAMS.map((team) => {
            const isExcluded = team.id === excludeId;
            if (isExcluded) return null;
            return (
              <button
                key={`${id}-opt-${team.id}`}
                type="button"
                onClick={() => {
                  onChange(team.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs sm:text-sm text-left hover:bg-slate-50 transition-colors min-w-0 ${team.id === selectedId ? 'bg-sky-50 text-sky-950 font-bold' : 'text-slate-700 font-semibold'}`}
              >
                <TeamLogo teamId={team.id} className="w-6 h-6 rounded-full border border-slate-200 bg-white p-0.5 shadow-sm shrink-0" />
                <span className="truncate min-w-0 flex-1">
                  {team.name} <span className="text-[10px] text-slate-400 font-normal hidden xs:inline">({team.nickname})</span>
                </span>
                {team.id === selectedId && (
                  <span className="ml-auto text-sky-650 shrink-0">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function App() {
  // Team selection
  const [team1Id, setTeam1Id] = useState<string>('');
  const [team2Id, setTeam2Id] = useState<string>('');
  const [isSettingUp, setIsSettingUp] = useState<boolean>(true);

  // Match State
  const [currentQuarter, setCurrentQuarter] = useState<number>(1);
  const [isMatchActive, setIsMatchActive] = useState<boolean>(false);
  const [matchDuration, setMatchDuration] = useState<number>(300); // Game duration in seconds
  const [events, setEvents] = useState<ScoringEvent[]>([]);
  
  // Timer Customization
  const [quarterDurationMin, setQuarterDurationMin] = useState<number>(5);
  const [timerMode, setTimerMode] = useState<'countup' | 'countdown'>('countdown');

  // Custom interface helper states
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);
  
  // Channel 7 Goal FX States
  const [channel7FxEnabled, setChannel7FxEnabled] = useState<boolean>(true);
  const [channel7GoalActive, setChannel7GoalActive] = useState<boolean>(false);
  const [channel7GoalTeam, setChannel7GoalTeam] = useState<AFLTeam | null>(null);

  // Active view tab in Scoreline table card
  const [scoreTableTab, setScoreTableTab] = useState<'standard' | 'quarters' | 'accuracy'>('standard');

  // Scroll tracking state for mobile landscape notch bar scores expansion
  const [hasScrolledPastScores, setHasScrolledPastScores] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      // Set to true once scrolled past the score cards in landscape
      setHasScrolledPastScores(window.scrollY > 120);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const team1 = AFL_TEAMS.find(t => t.id === team1Id) || AFL_TEAMS[0];
  const team2 = AFL_TEAMS.find(t => t.id === team2Id) || AFL_TEAMS[1];

  // Game clock interval
  useEffect(() => {
    let interval: any = null;
    if (isMatchActive) {
      interval = setInterval(() => {
        setMatchDuration(prev => {
          if (timerMode === 'countdown') {
            if (prev <= 1) {
              clearInterval(interval);
              setIsMatchActive(false);
              playSiren();
              alert("Time's up! The quarter is completed.");
              return 0;
            }
            return prev - 1;
          } else {
            return prev + 1;
          }
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isMatchActive, timerMode]);

  // High fidelity mechanical Carter 4100E Series 2 twin-tone trumpet siren
  const playSiren = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      // Carter Series 2 plays in two powerful, heavy mechanical twin-trumpet blasts
      const playSirenBlast = (startTime: number, duration: number) => {
        const oscs: OscillatorNode[] = [];
        const gainNode = ctx.createGain();
        
        // High quality wave shaper for authentic 4100E heavy copper-trumpet metal resonance and horn compression
        const shaper = ctx.createWaveShaper();
        const makeDistortionCurve = (amount = 35) => {
          const k = amount;
          const n_samples = 44100;
          const curve = new Float32Array(n_samples);
          const deg = Math.PI / 180;
          for (let i = 0; i < n_samples; ++i) {
            const x = (i * 2) / n_samples - 1;
            curve[i] = ((3 + k) * x * 15 * deg) / (Math.PI + k * Math.abs(x));
          }
          return curve;
        };
        shaper.curve = makeDistortionCurve(35);
        shaper.oversample = '4x';

        // Custom bandpass for the 4100E's focal acoustics (twin-port trumpets resonate loudly around 440Hz - 600Hz)
        const hornResonance = ctx.createBiquadFilter();
        hornResonance.type = 'bandpass';
        hornResonance.frequency.setValueAtTime(520, startTime);
        hornResonance.Q.setValueAtTime(1.4, startTime);

        // Lowpass to mirror acoustic absorption of stadium air distance
        const distanceLowpass = ctx.createBiquadFilter();
        distanceLowpass.type = 'lowpass';
        distanceLowpass.frequency.setValueAtTime(1600, startTime);

        // Standard mechanical amplitude envelope (spool up, high level sustained howl, and spool down wind out)
        gainNode.gain.setValueAtTime(0.001, startTime);
        gainNode.gain.linearRampToValueAtTime(0.65, startTime + 0.22); // Replicates physical rotor inertia acceleration
        gainNode.gain.setValueAtTime(0.65, startTime + duration - 0.45); 
        gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration); // Slow deceleration wind-out

        // Loud mechanical casing/housing shake LFO
        const motorShakeLfo = ctx.createOscillator();
        motorShakeLfo.type = 'sine';
        motorShakeLfo.frequency.setValueAtTime(7.5, startTime); // 7.5 Hz rotational tremor
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(12, startTime); // Frequency drift depth
        motorShakeLfo.connect(lfoGain);

        // Precise Gents/Carter 4100E Series 2 twin-tone base frequencies (usually ratio 5:6 - Major/Minor Third interval)
        // Primary twin-tones modeled specifically at ~415 Hz and ~498 Hz, alongside their mechanical rotor-compression harmonics
        const twinTrumpetFreqs = [
          415,  // Tone A (Low trumpet)
          498,  // Tone B (High trumpet)
          830,  // Tone A 1st Harmonic
          996,  // Tone B 1st Harmonic
          1245, // Tone A 2nd Harmonic
          1494  // Tone B 2nd Harmonic
        ];

        twinTrumpetFreqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          
          // Outer trumpets are predominantly rich sawtooth waves
          osc.type = idx < 2 ? 'sawtooth' : 'square';
          
          // Apply casing shake
          lfoGain.connect(osc.frequency);
          
          // Recreate physical stator rotor motor acceleration (spool-up):
          // Spools up from roughly 20% to full running frequency in 0.35s
          const targetFreq = freq;
          const startFreq = freq * 0.22;
          osc.frequency.setValueAtTime(startFreq, startTime);
          osc.frequency.exponentialRampToValueAtTime(targetFreq, startTime + 0.35);
          
          // Recreate physical stator rotor motor deceleration wind down (spool-down):
          // Ramps down to 25% of operating speed upon losing power at the end of the blast
          const finalFreq = freq * 0.25;
          osc.frequency.setValueAtTime(targetFreq, startTime + duration - 0.45);
          osc.frequency.exponentialRampToValueAtTime(finalFreq, startTime + duration);

          osc.connect(shaper);
          oscs.push(osc);
        });

        // Chain the signal path: Oscillators -> Waveshaper -> Horn Resin Filter -> Distance Filter -> Gain Envelope -> Output
        shaper.connect(hornResonance);
        hornResonance.connect(distanceLowpass);
        distanceLowpass.connect(gainNode);
        gainNode.connect(ctx.destination);

        // Turn everything on
        motorShakeLfo.start(startTime);
        oscs.forEach(osc => osc.start(startTime));

        // Clean termination
        motorShakeLfo.stop(startTime + duration);
        oscs.forEach(osc => osc.stop(startTime + duration));
      };

      // Play the traditional dual-blast pattern of the Australian AFL arenas
      playSirenBlast(ctx.currentTime, 1.8);
      playSirenBlast(ctx.currentTime + 2.1, 1.8);
    } catch (e) {
      console.log('Audio synthesis failed:', e);
    }
  };

  // Helper formatting for game time (MM:SS)
  const formatGameTime = (totalSeconds: number): string => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Dynamic calculations of real-time scores based on events list
  const getTeamScoreAtQuarter = (teamId: string, quarter: number | null = null): { goals: number; behinds: number; total: number } => {
    const filteredEvents = events.filter(e => {
      const isTeam = e.teamId === teamId;
      if (quarter !== null) {
        return isTeam && e.quarter === quarter;
      }
      return isTeam;
    });

    let goals = 0;
    let behinds = 0;
    
    filteredEvents.forEach(e => {
      if (e.type === 'goal') goals += 1;
      if (e.type === 'behind') behinds += 1;
    });

    return {
      goals,
      behinds,
      total: (goals * 6) + behinds
    };
  };

  // Cumulative score getter which returns the current standing
  const getTeamScoreCumulative = (teamId: string, upToQuarter: number): { goals: number; behinds: number; total: number } => {
    const filteredEvents = events.filter(e => e.teamId === teamId && e.quarter <= upToQuarter);
    let goals = 0;
    let behinds = 0;
    filteredEvents.forEach(e => {
      if (e.type === 'goal') goals += 1;
      if (e.type === 'behind') behinds += 1;
    });
    return { goals, behinds, total: (goals * 6) + behinds };
  };

  const team1Current = getTeamScoreAtQuarter(team1Id);
  const team2Current = getTeamScoreAtQuarter(team2Id);

  // Trigger scoring
  const handleScore = (teamId: string, type: ScoreType) => {
    const isTeam1 = teamId === team1Id;
    const selectedTeam = isTeam1 ? team1 : team2;
    
    // Trigger Channel 7 Goal FX overlay when goal scored and FX is enabled
    if (type === 'goal' && channel7FxEnabled && selectedTeam) {
      setChannel7GoalTeam(selectedTeam);
      setChannel7GoalActive(true);
      setTimeout(() => {
        setChannel7GoalActive(false);
        setChannel7GoalTeam(null);
      }, 2000); // Shorter duration: 2.0s instead of 2.5s (half a second shorter!)
    }

    // Capture score status *after* adding this point for correct chronological cumulative tracing
    const newGoals = teamId === team1Id 
      ? team1Current.goals + (type === 'goal' ? 1 : 0)
      : team2Current.goals + (type === 'goal' ? 1 : 0);
    const newBehinds = teamId === team1Id 
      ? team1Current.behinds + (type === 'behind' ? 1 : 0)
      : team2Current.behinds + (type === 'behind' ? 1 : 0);
    const newTotal = (newGoals * 6) + newBehinds;

    const elapsedSecs = timerMode === 'countdown'
      ? (quarterDurationMin * 60) - matchDuration
      : matchDuration;
    const absSecs = ((currentQuarter - 1) * quarterDurationMin * 60) + elapsedSecs;

    const newEvent: ScoringEvent = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: formatGameTime(matchDuration),
      teamId,
      teamName: selectedTeam?.name || '',
      type,
      points: type === 'goal' ? 6 : 1,
      quarter: currentQuarter,
      elapsedSeconds: elapsedSecs,
      absoluteSeconds: absSecs,
      cumulativeScore: {
        goals: newGoals,
        behinds: newBehinds,
        total: newTotal
      }
    };

    setEvents(prev => [newEvent, ...prev]);
  };

  // Deduct points (allows correcting accidental entries by removing the last event of that type for the corresponding team)
  const handleDeduct = (teamId: string, type: 'goal' | 'behind') => {
    // Find index of the most recent event of this type for this team (events index 0 is latest)
    const indexToDeduct = events.findIndex(e => e.teamId === teamId && e.type === type);
    if (indexToDeduct !== -1) {
      setEvents(prev => {
        const updated = [...prev];
        updated.splice(indexToDeduct, 1);
        
        // Recalculate cumulative scores chronologically
        let t1Goals = 0, t1Behinds = 0;
        let t2Goals = 0, t2Behinds = 0;
        
        const reversed = [...updated].reverse();
        const recalculated = reversed.map(e => {
          if (e.teamId === team1Id) {
            if (e.type === 'goal') t1Goals++;
            else t1Behinds++;
            return {
              ...e,
              cumulativeScore: {
                goals: t1Goals,
                behinds: t1Behinds,
                total: t1Goals * 6 + t1Behinds
              }
            };
          } else {
            if (e.type === 'goal') t2Goals++;
            else t2Behinds++;
            return {
              ...e,
              cumulativeScore: {
                goals: t2Goals,
                behinds: t2Behinds,
                total: t2Goals * 6 + t2Behinds
              }
            };
          }
        });
        return recalculated.reverse();
      });
    }
  };

  // Undo last scoring event
  const handleUndo = () => {
    if (events.length === 0) return;
    setEvents(prev => prev.slice(1));
  };

  // Reset entire match
  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset this match? All current scores and logs will be permanently erased.")) {
      setEvents([]);
      setCurrentQuarter(1);
      if (timerMode === 'countdown') {
        setMatchDuration(quarterDurationMin * 60);
      } else {
        setMatchDuration(0);
      }
      setIsMatchActive(false);
    }
  };

  // Start Match
  const startMatch = () => {
    if (!team1Id || !team2Id) {
      alert("Please select both a Home and Away team first!");
      return;
    }
    if (team1Id === team2Id) {
      alert("Home and Away teams must be different!");
      return;
    }
    setIsSettingUp(false);
    setIsMatchActive(true);
    // Automatically scroll to the top where scores are displayed immediately upon starting the match
    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }, 40);
  };

  // Trigger quarter change
  const handleNextQuarter = () => {
    if (currentQuarter < 4) {
      setCurrentQuarter(prev => prev + 1);
      if (timerMode === 'countdown') {
        setMatchDuration(quarterDurationMin * 60);
      } else {
        setMatchDuration(0);
      }
      setIsMatchActive(false); // Pause on transition
    } else {
      setIsMatchActive(false);
      alert(`The match is complete! Final score: ${team1?.name} ${team1Current.goals}.${team1Current.behinds} (${team1Current.total}) to ${team2?.name} ${team2Current.goals}.${team2Current.behinds} (${team2Current.total}).`);
    }
  };

  // Clipboard share builder
  const copyScoreToClipboard = () => {
    const textToCopy = `AFL MATCH RESULT:
${team1?.name} ${team1?.nickname}: ${team1Current.goals}.${team1Current.behinds} (${team1Current.total})
${team2?.name} ${team2?.nickname}: ${team2Current.goals}.${team2Current.behinds} (${team2Current.total})
Quarter: Q${currentQuarter} | Match Time Analyzed: ${formatGameTime(matchDuration)}
---
SCORELINE BREAKDOWN:
Q1 Score: ${team1?.name} ${getTeamScoreCumulative(team1Id, 1).goals}.${getTeamScoreCumulative(team1Id, 1).behinds} (${getTeamScoreCumulative(team1Id, 1).total}) | ${team2?.name} ${getTeamScoreCumulative(team2Id, 1).goals}.${getTeamScoreCumulative(team2Id, 1).behinds} (${getTeamScoreCumulative(team2Id, 1).total})
Q2 Score: ${team1?.name} ${getTeamScoreCumulative(team1Id, 2).goals}.${getTeamScoreCumulative(team1Id, 2).behinds} (${getTeamScoreCumulative(team1Id, 2).total}) | ${team2?.name} ${getTeamScoreCumulative(team2Id, 2).goals}.${getTeamScoreCumulative(team2Id, 2).behinds} (${getTeamScoreCumulative(team2Id, 2).total})
Q3 Score: ${team1?.name} ${getTeamScoreCumulative(team1Id, 3).goals}.${getTeamScoreCumulative(team1Id, 3).behinds} (${getTeamScoreCumulative(team1Id, 3).total}) | ${team2?.name} ${getTeamScoreCumulative(team2Id, 3).goals}.${getTeamScoreCumulative(team2Id, 3).behinds} (${getTeamScoreCumulative(team2Id, 3).total})
Q4 Score: ${team1?.name} ${team1Current.goals}.${team1Current.behinds} (${team1Current.total}) | ${team2?.name} ${team2Current.goals}.${team2Current.behinds} (${team2Current.total})

Tracked natively with AFL Score Tracker.`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 2600);
    });
  };

  // Swapping Team 1 and Team 2 sides
  const handleSwapSides = () => {
    const tempId = team1Id;
    setTeam1Id(team2Id);
    setTeam2Id(tempId);
    // Swap scores and updates in history by remapping the event records
    const updatedEvents = events.map(ev => {
      if (ev.teamId === team1Id) {
        return { ...ev, teamId: team2Id, teamName: team2?.name || '' };
      } else {
        return { ...ev, teamId: team1Id, teamName: team1?.name || '' };
      }
    });
    setEvents(updatedEvents);
  };

  // Team player loader safe values
  const team1Players = TEAM_PLAYERS[team1Id] || [];
  const team2Players = TEAM_PLAYERS[team2Id] || [];

  return (
    <div id="app-root-container" className="min-h-screen bg-slate-50 font-sans text-slate-900 transition-colors duration-200">
         {/* Mobile Landscape Styling & Overwrite Hooks */}
      <style>{`
        /* Global rules to remove the glossy shine/reflect layer from team logos */
        circle[fill="url(#gloss)"] {
          display: none !important;
        }

        /* Adaptive notch team display to prevent overhanging */
        .notch-team-name .full-name {
          display: none !important;
        }
        .notch-team-name .short-name {
          display: inline !important;
        }
        @media (min-width: 580px) {
          .notch-team-name .full-name {
            display: inline !important;
          }
          .notch-team-name .short-name {
            display: none !important;
          }
        }

        @media (orientation: landscape) and (max-height: 520px) {
          .notch-team-name .full-name {
            display: none !important;
          }
          .notch-team-name .short-name {
            display: inline !important;
          }
          .landscape-only-notch-bar {
            display: flex !important;
          }
          #navbar-accent {
            display: none !important;
          }
          #app-root-container {
            padding-top: 36px !important;
          }
          #scoreboard-section {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 12px !important;
            padding: 8px !important;
          }
          #team-1-card-container, #team-2-card-container {
            grid-column: span 1 !important;
            padding: 10px 12px 12px 12px !important;
          }
          /* Shrink spacing and margin inside live cards in landscape */
          #team-1-card-container div.my-6, 
          #team-2-card-container div.my-6 {
            margin-top: 6px !important;
            margin-bottom: 6px !important;
          }
          #team-1-card-container div.py-6, 
          #team-2-card-container div.py-6 {
            padding-top: 6px !important;
            padding-bottom: 6px !important;
          }
          #team-1-card-container p.text-2xl, 
          #team-2-card-container p.text-2xl {
            font-size: 1.25rem !important;
            line-height: 1.5rem !important;
          }
          #team-1-card-container .text-5xl, 
          #team-2-card-container .text-5xl {
            font-size: 1.75rem !important;
            line-height: 2rem !important;
          }
          #team-1-card-container .text-6xl, 
          #team-2-card-container .text-6xl {
            font-size: 2.25rem !important;
            line-height: 2.5rem !important;
          }
          /* Shrink Goal and Behind CTA buttons to fit fully on small height landcape scenes */
          #team1-goal-btn, #team1-behind-btn, 
          #team2-goal-btn, #team2-behind-btn {
            padding-top: 6px !important;
            padding-bottom: 6px !important;
            border-radius: 8px !important;
          }
          #team1-goal-btn span.text-xl, #team1-behind-btn span.text-xl, 
          #team2-goal-btn span.text-xl, #team2-behind-btn span.text-xl {
            font-size: 1.125rem !important;
            line-height: 1.25rem !important;
          }
          #team1-goal-btn span.text-xs, #team1-behind-btn span.text-xs, 
          #team2-goal-btn span.text-xs, #team2-behind-btn span.text-xs {
            font-size: 0.65rem !important;
            line-height: 0.75rem !important;
          }
          #match-timing-control-panel {
            display: none !important; /* Hide central timer panel under landscape orientation since the floating notch handles all matching controls */
          }
          /* Ensure all scrollable charts & tables span the full 2 columns on landscape mobile */
          #scoreline-table-card, 
          #scoring-ledger-card, 
          #live-score-worm-card, 
          #stats-head-to-head, 
          #roster-selector-card {
            grid-column: span 2 !important;
            width: 100% !important;
          }
          #table-logs-section {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 12px !important;
          }
          #scoreline-table-card, #scoring-ledger-card {
            grid-column: span 2 !important;
          }

          /* Side-by-side team selectors on mobile landscape and custom scrolling height */
          #match-setup-card {
            padding: 12px !important;
            overflow: visible !important;
          }
          #match-setup-card div.border-b {
            margin-bottom: 8px !important;
            padding-bottom: 4px !important;
          }
          #setup-team-grid {
            display: grid !important;
            grid-template-columns: 1fr auto 1fr !important;
            gap: 10px !important;
            align-items: center !important;
            overflow: visible !important;
          }
          #setup-team1-card, #setup-team2-card {
            grid-column: span 1 !important;
            padding: 10px !important;
            overflow: visible !important;
          }
          #setup-swap-container {
            grid-column: span 1 !important;
          }
          #setup-swap-container button {
            padding: 6px !important;
          }
          /* Compact preview containers under landscape-mobile selection */
          #setup-team1-card .p-2, #setup-team2-card .p-2 {
            padding: 4px 6px !important;
            margin-top: 4px !important;
          }
          #setup-team1-card .w-8, #setup-team2-card .w-8 {
            width: 24px !important;
            height: 24px !important;
          }
          #match-setup-card .absolute {
            max-height: 120px !important;
          }
        }
      `}</style>

      {/* Floating iPhone 13 Notch / Dynamic Scoreboard Header for Landscape mobile */}
      <div 
        className={`fixed top-0 left-1/2 -translate-x-1/2 h-10 bg-slate-950/95 backdrop-blur-md border border-slate-800 rounded-b-2xl z-50 px-4 flex items-center justify-center shadow-2xl hidden landscape-only-notch-bar text-white font-mono text-[10px] transition-all duration-300 ease-in-out ${
          hasScrolledPastScores ? 'gap-3 px-5 scale-102 w-[92vw] sm:w-auto sm:min-w-[460px]' : 'gap-2.5 min-w-0'
        }`}
      >
        <AnimatePresence mode="popLayout">
          {hasScrolledPastScores && (
            <motion.div 
              key="team1-notch-score"
              initial={{ opacity: 0, x: -12, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -12, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-1.5 shrink-0"
            >
              <span 
                className="px-1.5 py-0.5 rounded text-[9.5px] font-extrabold uppercase tracking-wider inline-block align-middle text-white shadow border border-slate-800/40 text-center select-none" 
                style={{ backgroundColor: team1?.primaryColor || '#fbbf24' }}
                title={team1?.name}
              >
                <span className="notch-team-name font-mono">
                  <span className="short-name">{getTeamAbbrev(team1Id)}</span>
                  <span className="full-name">{team1?.name}</span>
                </span>
              </span>
              <span className="bg-slate-900 border border-slate-800/80 px-1.5 py-0.5 rounded text-[9.5px] font-bold text-white shadow-inner shrink-0">
                {team1Current.goals}.{team1Current.behinds} <span className="text-yellow-400 font-extrabold flex-inline">({team1Current.total})</span>
              </span>
              <span className="h-3.5 w-[1px] bg-slate-800 ml-1 shrink-0"></span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Left status notch indicator: Quarter */}
        <span className="font-extrabold text-yellow-400 uppercase tracking-widest text-[9px] sm:text-[10px] shrink-0">
          Q{currentQuarter}
        </span>
        <span className="h-3 w-[1px] bg-slate-800 shrink-0"></span>
        
        {/* Center piece: Countdown / Elapsed game time */}
        <span className="font-bold text-emerald-400 flex items-center gap-1 text-[10px] sm:text-xs shrink-0">
          <Clock className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
          {formatGameTime(matchDuration)}
        </span>
        <span className="h-3 w-[1px] bg-slate-800 shrink-0"></span>
        
        {/* Clock controls directly in the dynamic island notch */}
        <button 
          onClick={() => setIsMatchActive(!isMatchActive)} 
          className={`px-2 py-0.5 bg-slate-900 hover:bg-slate-850 rounded text-[9px] font-bold tracking-tight transition shrink-0 ${isMatchActive ? 'text-amber-400' : 'text-emerald-400'}`}
        >
          {isMatchActive ? 'PAUSE' : 'START'}
        </button>

        <AnimatePresence mode="popLayout">
          {hasScrolledPastScores && (
            <motion.div 
              key="team2-notch-score"
              initial={{ opacity: 0, x: 12, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 12, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-1.5 shrink-0"
            >
              <span className="h-3.5 w-[1px] bg-slate-800 mr-1 shrink-0"></span>
              <span className="bg-slate-900 border border-slate-800/80 px-1.5 py-0.5 rounded text-[9.5px] font-bold text-white shadow-inner shrink-0">
                {team2Current.goals}.{team2Current.behinds} <span className="text-yellow-400 font-extrabold flex-inline">({team2Current.total})</span>
              </span>
              <span 
                className="px-1.5 py-0.5 rounded text-[9.5px] font-extrabold uppercase tracking-wider inline-block align-middle text-white shadow border border-slate-800/40 text-center select-none" 
                style={{ backgroundColor: team2?.primaryColor || '#ffffff' }}
                title={team2?.name}
              >
                <span className="notch-team-name font-mono">
                  <span className="short-name">{getTeamAbbrev(team2Id)}</span>
                  <span className="full-name">{team2?.name}</span>
                </span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Top Professional Game Banner */}
      <nav id="navbar-accent" className="sticky top-0 z-50 bg-slate-900 text-white shadow-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-500 rounded-lg text-slate-950 shadow-inner flex items-center justify-center">
              <Trophy className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight uppercase">AFL Score Tracker</h1>
              <p className="text-[10px] text-slate-400 font-mono">Australian Football League Scoreboard</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Goal Animation Toggle button */}
            <button 
              id="channel7-goal-fx-btn"
              onClick={() => setChannel7FxEnabled(!channel7FxEnabled)}
              title={channel7FxEnabled ? "Disable Goal Animation" : "Enable Goal Animation"}
              className={`px-2.5 py-1.5 rounded-lg border flex items-center gap-1.5 text-xs font-bold transition-all ${
                channel7FxEnabled 
                  ? 'bg-red-950/80 border-red-800 text-yellow-400 hover:bg-red-900/80' 
                  : 'bg-slate-950 border-slate-900 text-slate-500 hover:text-slate-300'
              }`}
            >
              <span className="text-sm">📺</span>
              <span className="hidden sm:inline">Goal Animation</span>
              <span className="text-[9px] px-1 rounded bg-black/40 text-slate-300">
                {channel7FxEnabled ? 'ON' : 'OFF'}
              </span>
            </button>

            {/* Audio Toggle button */}
            <button 
              id="audio-toggle-btn"
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? "Disable score system sounds" : "Enable score system sounds"}
              className={`p-2 rounded-lg border transition-colors ${
                soundEnabled 
                  ? 'bg-slate-800 border-slate-700 text-yellow-400 hover:bg-slate-700' 
                  : 'bg-slate-950 border-slate-900 text-slate-500 hover:text-slate-300'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Change setup mode toggle */}
            <button
              id="setup-mode-toggle-btn"
              onClick={() => setIsSettingUp(prev => !prev)}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 border border-slate-700 text-slate-200 hover:bg-slate-700 transition"
            >
              {isSettingUp ? 'Back to Scoreboard' : '⚙️ Match Setup / Teams'}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {isSettingUp ? (
          <div id="setup-panel-container" className="max-w-4xl mx-auto">
            <div 
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 overflow-hidden block"
              id="match-setup-card"
            >
              <div className="flex items-center justify-between border-b pb-3 mb-4">
                <span className="flex items-center gap-2 font-bold text-slate-800 tracking-tight">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
                  MATCH SETUP & TEAM SELECTION
                </span>
                <span className="text-xs text-slate-500 italic">Select 2 active teams for tracking</span>
              </div>

              <div id="setup-team-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-6 items-center">
                {/* Team 1 Selector Card */}
                <div id="setup-team1-card" className="md:col-span-3 bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col space-y-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Home Team (Team A)</span>
                  <CustomTeamSelect
                    id="home-team-dropdown"
                    selectedId={team1Id}
                    onChange={(val) => {
                      setTeam1Id(val);
                      if (val === team2Id) {
                        setTeam2Id("");
                      }
                    }}
                    excludeId={team2Id}
                    placeholder="-- select home team --"
                  />
                  
                  {/* Team Visual Logo preview */}
                  {team1Id ? (
                    <div className="flex items-center gap-3 mt-1.5 p-2 bg-white rounded-lg border border-slate-150 shadow-sm animate-fade-in">
                      <TeamLogo teamId={team1Id} className="w-8 h-8 rounded-full border border-slate-200 bg-white p-0.5 shadow-sm" />
                      <span className="text-xs font-semibold text-slate-755">
                        {team1?.name} {team1?.nickname}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 mt-1.5 p-2 bg-slate-100 rounded-lg border border-dashed border-slate-200 justify-center">
                      <span className="text-xs font-semibold text-slate-400">
                        -- select a team to view logo --
                      </span>
                    </div>
                  )}
                </div>

                {/* Swap / VS Indicator */}
                <div id="setup-swap-container" className="lg:col-span-1 flex justify-center">
                  <button
                    id="swap-teams-btn"
                    onClick={handleSwapSides}
                    className="p-3 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition duration-150 border border-slate-200 shadow-sm"
                    title="Swap Sides & Maintain Logs"
                  >
                    <ArrowLeftRight className="w-5 h-5 mx-auto" />
                  </button>
                </div>

                {/* Team 2 Selector Card */}
                <div id="setup-team2-card" className="md:col-span-3 bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col space-y-3">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Away Team (Team B)</span>
                  <CustomTeamSelect
                    id="away-team-dropdown"
                    selectedId={team2Id}
                    onChange={(val) => {
                      setTeam2Id(val);
                      if (val === team1Id) {
                        setTeam1Id("");
                      }
                    }}
                    excludeId={team1Id}
                    placeholder="-- select away team --"
                  />

                  {/* Team Visual Logo preview */}
                  {team2Id ? (
                    <div className="flex items-center gap-3 mt-1.5 p-2 bg-white rounded-lg border border-slate-150 shadow-sm animate-fade-in">
                      <TeamLogo teamId={team2Id} className="w-8 h-8 rounded-full border border-slate-200 bg-white p-0.5 shadow-sm" />
                      <span className="text-xs font-semibold text-slate-755">
                        {team2?.name} {team2?.nickname}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 mt-1.5 p-2 bg-slate-100 rounded-lg border border-dashed border-slate-200 justify-center">
                      <span className="text-xs font-semibold text-slate-400">
                        -- select a team to view logo --
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Timing Settings Row */}
              <div className="mt-8 pt-6 border-t border-slate-150">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  Quarter Timer Settings
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Select Quarter Duration */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-xs font-bold text-slate-700 block mb-1">Quarter Length</span>
                      <p className="text-[10px] text-slate-400">Specify the duration of a quarter in minutes.</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        id="quarter-duration-input"
                        min="1"
                        max="60"
                        value={quarterDurationMin}
                        onChange={(e) => {
                          const val = Math.max(1, Math.min(60, parseInt(e.target.value) || 20));
                          setQuarterDurationMin(val);
                          if (timerMode === 'countdown') {
                            setMatchDuration(val * 60);
                          }
                        }}
                        className="w-20 bg-white border border-slate-300 text-slate-800 py-1.5 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 text-center font-mono font-bold text-sm"
                      />
                      <span className="text-xs font-semibold text-slate-600">minutes</span>
                    </div>
                  </div>

                  {/* Select Count Direction */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-xs font-bold text-slate-700 block mb-1">Timer Direction</span>
                      <p className="text-[10px] text-slate-400">Choose to count elapsed or remaining time.</p>
                    </div>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer">
                        <input
                          type="radio"
                          name="timerMode"
                          checked={timerMode === 'countup'}
                          onChange={() => {
                            setTimerMode('countup');
                            setMatchDuration(0);
                          }}
                          className="text-sky-600 focus:ring-sky-500"
                        />
                        <span>Count Up</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer">
                        <input
                          type="radio"
                          name="timerMode"
                          checked={timerMode === 'countdown'}
                          onChange={() => {
                            setTimerMode('countdown');
                            setMatchDuration(quarterDurationMin * 60);
                          }}
                          className="text-sky-600 focus:ring-sky-500"
                        />
                        <span>Count Down</span>
                      </label>
                    </div>
                  </div>

                  {/* Manual Timer Entry */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between space-y-3">
                    <div>
                      <span className="text-xs font-bold text-slate-700 block mb-1">Set Starting Time</span>
                      <p className="text-[10px] text-slate-400">Manually offset current starting clock.</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-mono text-center mb-0.5">Min</span>
                        <input
                          type="number"
                          min="0"
                          max="99"
                          value={Math.floor(matchDuration / 60)}
                          onChange={(e) => {
                            const min = Math.max(0, parseInt(e.target.value) || 0);
                            const sec = matchDuration % 60;
                            setMatchDuration(min * 60 + sec);
                          }}
                          className="w-14 bg-white border border-slate-300 text-slate-800 py-1.5 px-2 rounded-lg text-center font-mono font-bold text-xs"
                        />
                      </div>
                      <span className="text-slate-400 font-bold font-mono mt-3">:</span>
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-mono text-center mb-0.5">Sec</span>
                        <input
                          type="number"
                          min="0"
                          max="59"
                          value={matchDuration % 60}
                          onChange={(e) => {
                            const sec = Math.max(0, Math.min(59, parseInt(e.target.value) || 0));
                            const min = Math.floor(matchDuration / 60);
                            setMatchDuration(min * 60 + sec);
                          }}
                          className="w-14 bg-white border border-slate-300 text-slate-800 py-1.5 px-2 rounded-lg text-center font-mono font-bold text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ready button */}
              <div className="mt-8 flex justify-end">
                <button
                  id="confirm-match-setup-btn"
                  onClick={startMatch}
                  className="px-6 py-3 font-semibold text-sm rounded-xl text-white bg-slate-900 border border-slate-800 hover:bg-slate-800 flex items-center gap-2 cursor-pointer shadow-sm shadow-emerald-200 active:scale-95 transition"
                >
                  <Trophy className="w-4 h-4 text-yellow-400" />
                  <span>Start Game</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in">

        {/* Central Live Scoreboard display */}
        <section id="scoreboard-section" className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Team 1 Live Card */}
          <div 
            id="team-1-card-container"
            className="md:col-span-5 bg-white rounded-2xl border-t-8 border outline border-slate-200 shadow-sm p-6 relative flex flex-col justify-between overflow-hidden"
            style={{ borderTopColor: team1?.primaryColor }}
          >
            {/* Direct local Goal overlay on Home Team score box */}
            <AnimatePresence>
              {channel7GoalActive && channel7GoalTeam?.id === team1Id && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 z-30 flex flex-col items-center justify-center p-4 rounded-2xl overflow-hidden select-none"
                  style={{ backgroundColor: `${channel7GoalTeam?.primaryColor}cf`, backdropFilter: 'blur(8px)' }}
                >
                  {/* Geometric broadcast background accents in team secondary colour */}
                  <div className="absolute inset-x-0 top-0 h-3" style={{ backgroundColor: channel7GoalTeam?.secondaryColor }} />
                  <div className="absolute inset-x-0 bottom-0 h-3" style={{ backgroundColor: channel7GoalTeam?.secondaryColor }} />
                  
                  {/* Subtle broadcast scanline overlay */}
                  <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.1)_50%,transparent_50%)] bg-[size:100%_4px] pointer-events-none" />
                  
                  {/* Sheen beam animation using secondary team color */}
                  <motion.div 
                    initial={{ left: '-120%' }}
                    animate={{ left: '120%' }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-3 bottom-3 w-56 skew-x-20 opacity-25 pointer-events-none"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${channel7GoalTeam?.secondaryColor || '#ffffff'}, transparent)`
                    }}
                  />

                  {/* Sports-Cast "GOAL!" and Logo center group */}
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: "spring", damping: 14, stiffness: 140 }}
                    className="relative z-10 flex flex-col items-center text-center space-y-4"
                  >
                    <div 
                      className="flex items-center gap-1.5 px-3 py-0.5 rounded-full border shadow-sm animate-pulse"
                      style={{ 
                        backgroundColor: channel7GoalTeam?.primaryColor, 
                        borderColor: channel7GoalTeam?.secondaryColor || 'rgba(255,255,255,0.2)' 
                      }}
                    >
                      <span className="text-[9px] font-black tracking-widest uppercase font-mono" style={{ color: channel7GoalTeam?.secondaryColor || '#ffffff' }}>
                        ★ GOAL SCORED ★
                      </span>
                    </div>

                    <motion.h2 
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
                      className="text-6xl sm:text-7xl md:text-8xl font-sans font-black italic tracking-wide leading-none uppercase text-white drop-shadow-[0_4px_0_#000000] py-2 px-12 overflow-visible select-none"
                      style={{ 
                        fontFamily: '"Arial Black", Impact, sans-serif',
                        color: channel7GoalTeam?.goldAccent ? '#FFD200' : '#ffffff',
                        WebkitTextStroke: `1.5px ${channel7GoalTeam?.secondaryColor || '#000000'}`
                      }}
                    >
                      GOAL!{"\u00A0"}
                    </motion.h2>

                    <div className="bg-slate-950/85 backdrop-blur-md px-6 py-2.5 rounded-2xl border border-slate-700/60 shadow-2xl flex items-center gap-4">
                      <TeamLogo teamId={channel7GoalTeam?.id} className="w-10 h-10 object-contain rounded-md bg-slate-900 p-1" />
                      <span className="text-base md:text-lg font-black uppercase tracking-wider text-white">
                        {channel7GoalTeam?.name} +6
                      </span>
                    </div>
                  </motion.div>

                  <div className="absolute bottom-4 py-0.5 px-2 bg-slate-950/80 rounded border border-slate-800 flex items-center justify-center gap-1.5 text-[8px] uppercase tracking-wider font-bold text-slate-300 pointer-events-none">
                    <span className="h-1.5 w-1.5 rounded-full animate-ping" style={{ backgroundColor: channel7GoalTeam?.secondaryColor || '#e11b22' }} />
                    <span>SCORE UPDATE</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Team Crest Icon Badge */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 tracking-tight uppercase">Home</span>
              <TeamLogo teamId={team1Id} className="w-10 h-10 shadow-sm rounded-md border border-slate-200 bg-white p-0.5 object-contain" />
            </div>

            <div>
              {/* Team Label */}
              <div className="space-y-1">
                <p 
                  className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight truncate max-w-full"
                  style={{ color: team1?.primaryColor }}
                  title={team1?.name}
                >
                  {team1?.name}
                </p>
                <div className="flex items-center gap-2 font-semibold text-sm text-slate-400">
                  <span>{team1?.nickname}</span>
                  <span className="h-1.5 w-1.5 bg-slate-300 rounded-full"></span>
                  <span className="flex gap-1">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: team1?.primaryColor }} />
                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: team1?.secondaryColor }} />
                  </span>
                </div>
              </div>

              {/* Actual Live AFL Digit Scoreline Display */}
              <div className="my-6 py-6 border-y border-slate-100 relative flex items-center justify-start gap-4">
                
                <div className="flex flex-col">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Scoreline (G.B)</span>
                  <div className="text-5xl font-extrabold tracking-tight text-slate-900 flex items-center font-mono leading-none">
                    <span>{team1Current.goals}</span>
                    <span className="text-slate-300 mx-1">.</span>
                    <span className="text-slate-500">{team1Current.behinds}</span>
                  </div>
                </div>

                <div className="ml-auto flex flex-col items-end">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Total</span>
                  <span className="text-6xl font-black text-slate-900 tracking-tighter font-mono leading-none">
                    {team1Current.total}
                  </span>
                </div>

              </div>
            </div>

            {/* Tap Action Buttons for Interactive AFL Scoring */}
            <div className="space-y-3">
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  id={`team1-goal-btn`}
                  onClick={() => handleScore(team1Id, 'goal')}
                  className="py-3 text-sm font-bold text-white uppercase rounded-xl shadow-md transition transform hover:-translate-y-0.5 active:scale-95 duration-100 flex flex-col items-center justify-center select-none cursor-pointer"
                  style={{ 
                    backgroundColor: team1?.primaryColor,
                    borderColor: team1?.secondaryColor,
                    borderWidth: team1?.goldAccent ? '2px' : '0px'
                  }}
                >
                  <span className="text-xl font-black tracking-tight mt-0.5">GOAL</span>
                  <span className="text-xs font-semibold tracking-wider opacity-90 font-mono">+6 PTS</span>
                </button>

                <button
                  id={`team1-behind-btn`}
                  onClick={() => handleScore(team1Id, 'behind')}
                  className="py-3 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 uppercase rounded-xl shadow-sm transition transform hover:-translate-y-0.5 active:scale-95 duration-100 flex flex-col items-center justify-center select-none cursor-pointer"
                >
                  <span className="text-xl font-black tracking-tight text-slate-900 mt-0.5">BEHIND</span>
                  <span className="text-xs font-semibold tracking-wider text-slate-500 font-mono">+1 PT</span>
                </button>
              </div>

              {/* No bg small text-only correction adjustment buttons matching the columns above */}
              <div className="grid grid-cols-2 gap-3 px-1 text-center font-mono text-xs text-slate-400 pt-0.5">
                <button
                  id="team1-deduct-goal-btn"
                  onClick={() => handleDeduct(team1Id, 'goal')}
                  className="hover:text-rose-600 transition flex items-center justify-center gap-0.5 cursor-pointer font-bold focus:outline-none py-0.5"
                  title="Deduct Goal (-6)"
                >
                  &minus;6
                </button>
                <button
                  id="team1-deduct-behind-btn"
                  onClick={() => handleDeduct(team1Id, 'behind')}
                  className="hover:text-rose-600 transition flex items-center justify-center gap-0.5 cursor-pointer font-bold focus:outline-none py-0.5"
                  title="Deduct Behind (-1)"
                >
                  &minus;1
                </button>
              </div>

            </div>
          </div>

          {/* Timing / Period / Universal Control Panel */}
          <div id="match-timing-control-panel" className="md:col-span-2 flex flex-col justify-between bg-slate-900 text-white rounded-2xl border border-slate-800 p-5 shadow-lg text-center gap-4 relative overflow-hidden">
            
            {/* Ambient background styling */}
            <div className="absolute top-0 inset-x-0 h-1 bg-yellow-400" />
            
            {/* Quarter Status */}
            <div>
              <p className="text-xs font-bold text-slate-400 font-mono tracking-wider uppercase mb-1">Quarter Status</p>
              <div className="inline-flex items-center justify-center text-4xl font-extrabold text-white tracking-tight pb-2 relative font-mono">
                Q{currentQuarter}
              </div>
              <div className="flex justify-center gap-1.5 mt-1.5">
                {[1, 2, 3, 4].map(qNum => (
                  <span 
                    key={`q-indicator-${qNum}`} 
                    className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                      qNum === currentQuarter 
                        ? 'bg-yellow-400 shadow-sm shadow-yellow-300 scale-125' 
                        : qNum < currentQuarter 
                          ? 'bg-slate-600' 
                          : 'bg-slate-800 border border-slate-700'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Quarter Progress / Timer Panel */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80 my-2">
              <span className="text-[10px] font-bold text-slate-500 font-mono tracking-widest uppercase block mb-1">
                {timerMode === 'countdown' ? 'Remaining Game Time' : 'Elapsed Game Time'}
              </span>
              <div className="text-2xl font-black tracking-widest font-mono text-emerald-400 flex justify-center items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-500 animate-pulse" />
                <span>{formatGameTime(matchDuration)}</span>
              </div>

              {!isMatchActive && (
                <div className="flex flex-col items-center gap-1.5 mt-2.5 pt-2 border-t border-slate-800/60">
                  <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Adjust Clock</span>
                  <div className="flex items-center gap-1 justify-center">
                    <button
                      onClick={() => setMatchDuration(prev => Math.max(0, prev - 60))}
                      className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-[10px] font-mono font-bold rounded text-slate-300 transition"
                      title="-1 Minute"
                    >
                      -1m
                    </button>
                    <button
                      onClick={() => setMatchDuration(prev => Math.max(0, prev - 10))}
                      className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-[10px] font-mono font-bold rounded text-slate-300 transition"
                      title="-10 Seconds"
                    >
                      -10s
                    </button>
                    <button
                      onClick={() => setMatchDuration(prev => prev + 10)}
                      className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-[10px] font-mono font-bold rounded text-slate-300 transition"
                      title="+10 Seconds"
                    >
                      +10s
                    </button>
                    <button
                      onClick={() => setMatchDuration(prev => prev + 60)}
                      className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-[10px] font-mono font-bold rounded text-slate-300 transition"
                      title="+1 Minute"
                    >
                      +1m
                    </button>
                  </div>
                </div>
              )}
              
              <div className="flex justify-center gap-2 mt-2.5">
                <button
                  id="timer-play-pause-btn"
                  onClick={() => {
                    setIsMatchActive(!isMatchActive);
                  }}
                  className={`p-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 border transition-colors ${
                    isMatchActive 
                      ? 'bg-amber-600/25 border-amber-600/50 hover:bg-amber-600/40 text-amber-300' 
                      : 'bg-emerald-600/25 border-emerald-600/50 hover:bg-emerald-600/40 text-emerald-300'
                  }`}
                  title={isMatchActive ? "Power clock off" : "Power clock on"}
                >
                  {isMatchActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isMatchActive ? 'Pause' : 'Start'}</span>
                </button>
              </div>
            </div>

            {/* Next Quarter Increment & Universal Actions */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <button
                id="next-quarter-btn"
                onClick={handleNextQuarter}
                className="w-full py-2 bg-slate-800 hover:bg-slate-700 active:scale-95 rounded-lg text-xs font-bold text-slate-200 transition duration-100 flex items-center justify-center gap-1.5 border border-slate-700"
              >
                <span>{currentQuarter < 4 ? 'Next Quarter' : 'Finish Match'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <div className="grid grid-cols-2 gap-2 mt-2">
                <button
                  id="undo-action-btn"
                  onClick={handleUndo}
                  disabled={events.length === 0}
                  className={`py-1.5 rounded-lg text-[10px] font-bold transition duration-100 flex items-center justify-center gap-1 border ${
                    events.length === 0 
                      ? 'bg-slate-950 border-slate-900 text-slate-700 cursor-not-allowed' 
                      : 'bg-slate-850 hover:bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                  title="Undo last recorded score"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                  <span>Undo</span>
                </button>

                <button
                  id="reset-match-btn"
                  onClick={handleReset}
                  className="py-1.5 bg-rose-950/50 hover:bg-rose-900/50 border border-rose-900/40 rounded-lg text-[10px] font-bold text-rose-300 transition duration-100 flex items-center justify-center gap-1"
                  title="Wipe matching tables"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Share Score Button */}
              <button
                id="copy-to-clipboard-btn"
                onClick={copyScoreToClipboard}
                className={`w-full mt-2 py-2 text-xs font-bold rounded-lg transition-all duration-300 border flex items-center justify-center gap-1.5 cursor-pointer ${
                  copiedNotification 
                    ? 'bg-emerald-950 text-emerald-400 border-emerald-800' 
                    : 'bg-slate-800 hover:bg-slate-750 text-slate-300 border-slate-700'
                }`}
              >
                {copiedNotification ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied Score!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copy Score Line</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Team 2 Live Card */}
          <div 
            id="team-2-card-container"
            className="md:col-span-5 bg-white rounded-2xl border-t-8 border outline border-slate-200 shadow-sm p-6 relative flex flex-col justify-between overflow-hidden"
            style={{ borderTopColor: team2?.primaryColor }}
          >
            {/* Direct local Goal overlay on Away Team score box */}
            <AnimatePresence>
              {channel7GoalActive && channel7GoalTeam?.id === team2Id && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 z-30 flex flex-col items-center justify-center p-4 rounded-2xl overflow-hidden select-none"
                  style={{ backgroundColor: `${channel7GoalTeam?.primaryColor}cf`, backdropFilter: 'blur(8px)' }}
                >
                  {/* Geometric broadcast background accents in team secondary colour */}
                  <div className="absolute inset-x-0 top-0 h-3" style={{ backgroundColor: channel7GoalTeam?.secondaryColor }} />
                  <div className="absolute inset-x-0 bottom-0 h-3" style={{ backgroundColor: channel7GoalTeam?.secondaryColor }} />
                  
                  {/* Subtle broadcast scanline overlay */}
                  <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.1)_50%,transparent_50%)] bg-[size:100%_4px] pointer-events-none" />
                  
                  {/* Sheen beam animation using secondary team color */}
                  <motion.div 
                    initial={{ left: '-120%' }}
                    animate={{ left: '120%' }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-3 bottom-3 w-56 skew-x-20 opacity-25 pointer-events-none"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${channel7GoalTeam?.secondaryColor || '#ffffff'}, transparent)`
                    }}
                  />

                  {/* Sports-Cast "GOAL!" and Logo center group */}
                  <motion.div
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ type: "spring", damping: 14, stiffness: 140 }}
                    className="relative z-10 flex flex-col items-center text-center space-y-4"
                  >
                    <div 
                      className="flex items-center gap-1.5 px-3 py-0.5 rounded-full border shadow-sm animate-pulse"
                      style={{ 
                        backgroundColor: channel7GoalTeam?.primaryColor, 
                        borderColor: channel7GoalTeam?.secondaryColor || 'rgba(255,255,255,0.2)' 
                      }}
                    >
                      <span className="text-[9px] font-black tracking-widest uppercase font-mono" style={{ color: channel7GoalTeam?.secondaryColor || '#ffffff' }}>
                        ★ GOAL SCORED ★
                      </span>
                    </div>

                    <motion.h2 
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
                      className="text-6xl sm:text-7xl md:text-8xl font-sans font-black italic tracking-wide leading-none uppercase text-white drop-shadow-[0_4px_0_#000000] py-2 px-12 overflow-visible select-none"
                      style={{ 
                        fontFamily: '"Arial Black", Impact, sans-serif',
                        color: channel7GoalTeam?.goldAccent ? '#FFD200' : '#ffffff',
                        WebkitTextStroke: `1.5px ${channel7GoalTeam?.secondaryColor || '#000000'}`
                      }}
                    >
                      GOAL!{"\u00A0"}
                    </motion.h2>

                    <div className="bg-slate-950/85 backdrop-blur-md px-6 py-2.5 rounded-2xl border border-slate-700/60 shadow-2xl flex items-center gap-4">
                      <TeamLogo teamId={channel7GoalTeam?.id} className="w-10 h-10 object-contain rounded-md bg-slate-900 p-1" />
                      <span className="text-base md:text-lg font-black uppercase tracking-wider text-white">
                        {channel7GoalTeam?.name} +6
                      </span>
                    </div>
                  </motion.div>

                  <div className="absolute bottom-4 py-0.5 px-2 bg-slate-950/80 rounded border border-slate-800 flex items-center justify-center gap-1.5 text-[8px] uppercase tracking-wider font-bold text-slate-300 pointer-events-none">
                    <span className="h-1.5 w-1.5 rounded-full animate-ping" style={{ backgroundColor: channel7GoalTeam?.secondaryColor || '#e11b22' }} />
                    <span>SCORE UPDATE</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Team Crest Icon Badge */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 tracking-tight uppercase">Away</span>
              <TeamLogo teamId={team2Id} className="w-10 h-10 shadow-sm rounded-md border border-slate-200 bg-white p-0.5 object-contain" />
            </div>

            <div>
              {/* Team Label */}
              <div className="space-y-1">
                <p 
                  className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight truncate max-w-full"
                  style={{ color: team2?.primaryColor }}
                  title={team2?.name}
                >
                  {team2?.name}
                </p>
                <div className="flex items-center gap-2 font-semibold text-sm text-slate-400">
                  <span>{team2?.nickname}</span>
                  <span className="h-1.5 w-1.5 bg-slate-300 rounded-full"></span>
                  <span className="flex gap-1">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: team2?.primaryColor }} />
                    <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: team2?.secondaryColor }} />
                  </span>
                </div>
              </div>

              {/* Actual Live AFL Digit Scoreline Display */}
              <div className="my-6 py-6 border-y border-slate-100 relative flex items-center justify-start gap-4">
                
                <div className="flex flex-col">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Scoreline (G.B)</span>
                  <div className="text-5xl font-extrabold tracking-tight text-slate-900 flex items-center font-mono leading-none">
                    <span>{team2Current.goals}</span>
                    <span className="text-slate-300 mx-1">.</span>
                    <span className="text-slate-500">{team2Current.behinds}</span>
                  </div>
                </div>

                <div className="ml-auto flex flex-col items-end">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Total</span>
                  <span className="text-6xl font-black text-slate-900 tracking-tighter font-mono leading-none">
                    {team2Current.total}
                  </span>
                </div>

              </div>
            </div>

            {/* Tap Action Buttons for Interactive AFL Scoring */}
            <div className="space-y-3">
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  id={`team2-goal-btn`}
                  onClick={() => handleScore(team2Id, 'goal')}
                  className="py-3 text-sm font-bold text-white uppercase rounded-xl shadow-md transition transform hover:-translate-y-0.5 active:scale-95 duration-100 flex flex-col items-center justify-center select-none cursor-pointer"
                  style={{ 
                    backgroundColor: team2?.primaryColor,
                    borderColor: team2?.secondaryColor,
                    borderWidth: team2?.goldAccent ? '2px' : '0px'
                  }}
                >
                  <span className="text-xl font-black tracking-tight mt-0.5">GOAL</span>
                  <span className="text-xs font-semibold tracking-wider opacity-90 font-mono">+6 PTS</span>
                </button>

                <button
                  id={`team2-behind-btn`}
                  onClick={() => handleScore(team2Id, 'behind')}
                  className="py-3 text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 uppercase rounded-xl shadow-sm transition transform hover:-translate-y-0.5 active:scale-95 duration-100 flex flex-col items-center justify-center select-none cursor-pointer"
                >
                  <span className="text-xl font-black tracking-tight text-slate-900 mt-0.5">BEHIND</span>
                  <span className="text-xs font-semibold tracking-wider text-slate-500 font-mono">+1 PT</span>
                </button>
              </div>

              {/* No bg small text-only correction adjustment buttons matching the columns above */}
              <div className="grid grid-cols-2 gap-3 px-1 text-center font-mono text-xs text-slate-400 pt-0.5">
                <button
                  id="team2-deduct-goal-btn"
                  onClick={() => handleDeduct(team2Id, 'goal')}
                  className="hover:text-rose-600 transition flex items-center justify-center gap-0.5 cursor-pointer font-bold focus:outline-none py-0.5"
                  title="Deduct Goal (-6)"
                >
                  &minus;6
                </button>
                <button
                  id="team2-deduct-behind-btn"
                  onClick={() => handleDeduct(team2Id, 'behind')}
                  className="hover:text-rose-600 transition flex items-center justify-center gap-0.5 cursor-pointer font-bold focus:outline-none py-0.5"
                  title="Deduct Behind (-1)"
                >
                  &minus;1
                </button>
              </div>

            </div>
          </div>

        </section>

        {/* Bottom Details (Table & Events Timeline Grid) */}
        <section id="table-logs-section" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* COMPLETE SCORELINE TABLE CARD */}
          <div id="scoreline-table-card" className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 mb-4">
              <div>
                <h3 className="text-sm font-bold tracking-tight text-slate-800 flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span>OFFICIAL MATCH SCORELINE TABLE</span>
                </h3>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">Real-time goals, behinds, and split standings</p>
              </div>

              {/* Table Tab Selector Buttons */}
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
                <button
                  id="tab-standard-btn"
                  onClick={() => setScoreTableTab('standard')}
                  className={`px-3 py-1 font-semibold rounded-md transition ${scoreTableTab === 'standard' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  Scorecard
                </button>
                <button
                  id="tab-quarters-btn"
                  onClick={() => setScoreTableTab('quarters')}
                  className={`px-3 py-1 font-semibold rounded-md transition ${scoreTableTab === 'quarters' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  By Quarters
                </button>
                <button
                  id="tab-accuracy-btn"
                  onClick={() => setScoreTableTab('accuracy')}
                  className={`px-3 py-1 font-semibold rounded-md transition ${scoreTableTab === 'accuracy' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  Accuracy
                </button>
              </div>
            </div>

            {/* TAB CONTENT: STANDARD SCORECARD */}
            <div className="flex-1">
              {scoreTableTab === 'standard' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse" id="standard-scorecard-table">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-bold font-mono uppercase tracking-wider bg-slate-50">
                        <th className="py-2.5 px-3">Team Name</th>
                        <th className="py-2.5 px-3 text-center">Scoreline Format</th>
                        <th className="py-2.5 px-3 text-center">Goals (+6)</th>
                        <th className="py-2.5 px-3 text-center">Behinds (+1)</th>
                        <th className="py-2.5 px-3 text-right text-slate-900 font-black">Total Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {/* Team 1 Standings Row */}
                      <tr className="hover:bg-slate-50/50 transition">
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: team1.primaryColor }} />
                            <span className="font-bold text-slate-800">{team1.name}</span>
                            <span className="text-xs text-slate-400 italic">({team1.nickname})</span>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-center font-mono font-semibold text-slate-500">
                          {team1Current.goals}.{team1Current.behinds}.{team1Current.total}
                        </td>
                        <td className="py-3 px-3 text-center font-mono text-slate-600 font-bold bg-amber-50/20">{team1Current.goals}</td>
                        <td className="py-3 px-3 text-center font-mono text-slate-600">{team1Current.behinds}</td>
                        <td className="py-3 px-3 text-right font-mono font-extrabold text-slate-900 bg-slate-50/40">{team1Current.total}</td>
                      </tr>

                      {/* Team 2 Standings Row */}
                      <tr className="hover:bg-slate-50/50 transition">
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: team2.primaryColor }} />
                            <span className="font-bold text-slate-800">{team2.name}</span>
                            <span className="text-xs text-slate-400 italic">({team2.nickname})</span>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-center font-mono font-semibold text-slate-500">
                          {team2Current.goals}.{team2Current.behinds}.{team2Current.total}
                        </td>
                        <td className="py-3 px-3 text-center font-mono text-slate-600 font-bold bg-amber-50/20">{team2Current.goals}</td>
                        <td className="py-3 px-3 text-center font-mono text-slate-600">{team2Current.behinds}</td>
                        <td className="py-3 px-3 text-right font-mono font-extrabold text-slate-900 bg-slate-50/40">{team2Current.total}</td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Aesthetic visual team bar */}
                  <div className="mt-8 pt-4 border-t border-slate-100">
                    <div className="flex justify-between items-center text-xs font-semibold text-slate-500 mb-2">
                      <span>Score Split Analysis</span>
                      <span className="font-mono">Total Points Scored: {team1Current.total + team2Current.total}</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
                      {team1Current.total === 0 && team2Current.total === 0 ? (
                        <div className="w-full bg-slate-200" />
                      ) : (
                        <>
                          <div 
                            style={{ 
                              width: `${(team1Current.total / (team1Current.total + team2Current.total || 1)) * 100}%`,
                              backgroundColor: team1.primaryColor
                            }} 
                            className="h-full transition-all duration-300" 
                          />
                          <div 
                            style={{ 
                              width: `${(team2Current.total / (team1Current.total + team2Current.total || 1)) * 100}%`,
                              backgroundColor: team2.primaryColor
                            }} 
                            className="h-full transition-all duration-300" 
                          />
                        </>
                      )}
                    </div>
                    <div className="flex justify-between text-[10px] font-mono font-bold mt-1">
                      <span style={{ color: team1.primaryColor }}>{team1.name} ({Math.round((team1Current.total / (team1Current.total + team2Current.total || 1)) * 100)}%)</span>
                      <span style={{ color: team2.primaryColor }}>{team2.name} ({Math.round((team2Current.total / (team1Current.total + team2Current.total || 1)) * 100)}%)</span>
                    </div>
                  </div>

                  {/* Dynamic Match Score Worm Progression Graph */}
                  <ScoreWorm 
                    events={events}
                    team1={team1}
                    team2={team2}
                    team1Id={team1Id}
                    team2Id={team2Id}
                  />
                </div>
              )}

              {/* TAB CONTENT: QUARTERS STANDING */}
              {scoreTableTab === 'quarters' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse" id="quarters-scorecard-table">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 text-[10px] font-bold font-mono uppercase tracking-wider bg-slate-50">
                        <th className="py-2.5 px-3">Team Name</th>
                        <th className="py-2.5 px-3 text-center">Q1 Score</th>
                        <th className="py-2.5 px-3 text-center">Q2 Score</th>
                        <th className="py-2.5 px-3 text-center">Q3 Score</th>
                        <th className="py-2.5 px-3 text-center">Q4 Score</th>
                        <th className="py-2.5 px-3 text-right text-slate-900 font-extrabold">Final G.B (Total)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {/* Team 1 quarters */}
                      <tr className="hover:bg-slate-50/50 transition">
                        <td className="py-3 px-3 font-semibold text-slate-800">{team1.name}</td>
                        <td className="py-3 px-3 text-center font-mono">
                          <span className="text-slate-400 text-xs">
                            {getTeamScoreAtQuarter(team1Id, 1).goals}.{getTeamScoreAtQuarter(team1Id, 1).behinds}
                          </span>
                          <span className="font-bold text-slate-700 block text-xs">
                            ({getTeamScoreAtQuarter(team1Id, 1).total})
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center font-mono">
                          <span className="text-slate-400 text-xs">
                            {getTeamScoreAtQuarter(team1Id, 2).goals}.{getTeamScoreAtQuarter(team1Id, 2).behinds}
                          </span>
                          <span className="font-bold text-slate-700 block text-xs">
                            ({getTeamScoreAtQuarter(team1Id, 2).total})
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center font-mono">
                          <span className="text-slate-400 text-xs">
                            {getTeamScoreAtQuarter(team1Id, 3).goals}.{getTeamScoreAtQuarter(team1Id, 3).behinds}
                          </span>
                          <span className="font-bold text-slate-700 block text-xs">
                            ({getTeamScoreAtQuarter(team1Id, 3).total})
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center font-mono">
                          <span className="text-slate-400 text-xs">
                            {getTeamScoreAtQuarter(team1Id, 4).goals}.{getTeamScoreAtQuarter(team1Id, 4).behinds}
                          </span>
                          <span className="font-bold text-slate-700 block text-xs">
                            ({getTeamScoreAtQuarter(team1Id, 4).total})
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-black text-slate-900 text-xs bg-slate-50">
                          {team1Current.goals}.{team1Current.behinds} ({team1Current.total})
                        </td>
                      </tr>

                      {/* Team 2 quarters */}
                      <tr className="hover:bg-slate-50/50 transition">
                        <td className="py-3 px-3 font-semibold text-slate-800">{team2.name}</td>
                        <td className="py-3 px-3 text-center font-mono">
                          <span className="text-slate-400 text-xs">
                            {getTeamScoreAtQuarter(team2Id, 1).goals}.{getTeamScoreAtQuarter(team2Id, 1).behinds}
                          </span>
                          <span className="font-bold text-slate-700 block text-xs">
                            ({getTeamScoreAtQuarter(team2Id, 1).total})
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center font-mono">
                          <span className="text-slate-400 text-xs">
                            {getTeamScoreAtQuarter(team2Id, 2).goals}.{getTeamScoreAtQuarter(team2Id, 2).behinds}
                          </span>
                          <span className="font-bold text-slate-700 block text-xs">
                            ({getTeamScoreAtQuarter(team2Id, 2).total})
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center font-mono">
                          <span className="text-slate-400 text-xs">
                            {getTeamScoreAtQuarter(team2Id, 3).goals}.{getTeamScoreAtQuarter(team2Id, 3).behinds}
                          </span>
                          <span className="font-bold text-slate-700 block text-xs">
                            ({getTeamScoreAtQuarter(team2Id, 3).total})
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center font-mono">
                          <span className="text-slate-400 text-xs">
                            {getTeamScoreAtQuarter(team2Id, 4).goals}.{getTeamScoreAtQuarter(team2Id, 4).behinds}
                          </span>
                          <span className="font-bold text-slate-700 block text-xs">
                            ({getTeamScoreAtQuarter(team2Id, 4).total})
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-black text-slate-900 text-xs bg-slate-50">
                          {team2Current.goals}.{team2Current.behinds} ({team2Current.total})
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  <p className="text-[10px] text-slate-400 italic mt-3 text-right font-mono">*Scores listed represent individual scores kicked DURING that quarter, not cumulative match progressions.</p>
                </div>
              )}

              {/* TAB CONTENT: ACCURACY & ATTEMPTS */}
              {scoreTableTab === 'accuracy' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Team 1 Accuracy */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-slate-700">{team1.name} Accuracy</span>
                        <span className="font-mono text-sm font-extrabold pr-1">
                          {team1Current.goals || team1Current.behinds 
                            ? `${Math.round((team1Current.goals / (team1Current.goals + team1Current.behinds)) * 100)}%` 
                            : '0%'}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-300"
                          style={{ 
                            width: `${team1Current.goals || team1Current.behinds ? (team1Current.goals / (team1Current.goals + team1Current.behinds)) * 100 : 0}%`,
                            backgroundColor: team1.primaryColor
                          }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 font-mono mt-2 pt-1 border-t border-slate-100">
                        <span>Total Shots: {team1Current.goals + team1Current.behinds}</span>
                        <span className="text-right">Goal Ratio: {team1Current.goals}/{team1Current.goals + team1Current.behinds}</span>
                      </div>
                    </div>

                    {/* Team 2 Accuracy */}
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-slate-700">{team2.name} Accuracy</span>
                        <span className="font-mono text-sm font-extrabold pr-1">
                          {team2Current.goals || team2Current.behinds 
                            ? `${Math.round((team2Current.goals / (team2Current.goals + team2Current.behinds)) * 100)}%` 
                            : '0%'}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-300"
                          style={{ 
                            width: `${team2Current.goals || team2Current.behinds ? (team2Current.goals / (team2Current.goals + team2Current.behinds)) * 100 : 0}%`,
                            backgroundColor: team2.primaryColor
                          }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 font-mono mt-2 pt-1 border-t border-slate-100">
                        <span>Total Shots: {team2Current.goals + team2Current.behinds}</span>
                        <span className="text-right">Goal Ratio: {team2Current.goals}/{team2Current.goals + team2Current.behinds}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 italic font-mono">*Accuracy is evaluated as goals kicked against overall scoring shots (Goals / [Goals + Behinds]). Out of bounds or non-scoring events are not indexed.</p>
                </div>
              )}
            </div>

            {/* High level visual trophy indicator */}
            <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-3">
              <Award className="w-5 h-5 text-yellow-500 shrink-0" />
              <div className="text-xs">
                {team1Current.total === team2Current.total ? (
                  <p className="font-semibold text-slate-600">The game is currently a <strong className="text-slate-800">Draw</strong>.</p>
                ) : (
                  <p className="font-semibold text-slate-600">
                    Leader:{' '}
                    <strong className="text-slate-800 font-extrabold uppercase" style={{ color: team1Current.total > team2Current.total ? team1.primaryColor : team2.primaryColor }}>
                      {team1Current.total > team2Current.total ? team1.name : team2.name}
                    </strong>{' '}
                    by <strong className="font-bold text-slate-800 font-mono">{Math.abs(team1Current.total - team2Current.total)}</strong> points.
                  </p>
                )}
              </div>
            </div>

          </div>

          {/* SCORING LEDGER & EVENT TIMELINE */}
          <div id="scoring-ledger-card" className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-start">
            <div className="flex items-center justify-between border-b pb-4 mb-4">
              <div>
                <h3 className="text-sm font-bold tracking-tight text-slate-800 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  <span>SCORING TIMELINE</span>
                </h3>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">Log of scoring events</p>
              </div>
              
              <span className="text-[11px] bg-slate-100 text-slate-600 font-mono font-bold px-2.5 py-1 rounded">
                {events.length} Events
              </span>
            </div>

            {/* Event List */}
            <div className="flex-1 overflow-y-auto max-h-[340px] pr-1 space-y-3" id="journal-events-list">
              <AnimatePresence initial={false}>
                {events.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center text-slate-400 space-y-2"
                  >
                    <Clock className="w-8 h-8 text-slate-300 stroke-[1.5]" />
                    <p className="text-xs font-semibold">No goals or behinds registered yet.</p>
                    <p className="text-[10px] text-slate-400 italic">Scores clicked on the big cards above will construct a log ledger here.</p>
                  </motion.div>
                ) : (
                  events.map((event, index) => {
                    const isGoal = event.type === 'goal';
                    const evTeam = event.teamId === team1Id ? team1 : team2;
                    
                    return (
                      <motion.div
                        key={`evt-log-${event.id}`}
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 25 }}
                        transition={{ duration: 0.18 }}
                        className={`p-3 rounded-xl border text-xs flex items-center justify-between shadow-sm transition hover:shadow-md ${
                          isGoal 
                            ? 'bg-amber-50/20 border-amber-200/50' 
                            : 'bg-slate-50 border-slate-150'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {/* Left indicator: team crest logo logo with small color indicator bar */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span 
                              className="w-1.5 h-6 rounded-full shrink-0" 
                              style={{ backgroundColor: evTeam?.primaryColor }}
                            />
                            <TeamLogo teamId={event.teamId} className="w-6 h-6 object-contain rounded-md border border-slate-250 bg-white p-0.5" />
                          </div>
                          
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-extrabold text-slate-800">{evTeam?.name}</span>
                              <span className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase font-mono ${
                                isGoal 
                                  ? 'bg-amber-100 text-amber-800' 
                                  : 'bg-slate-200 text-slate-700'
                              }`}>
                                {isGoal ? 'GOAL (+6)' : 'BEHIND (+1)'}
                              </span>
                            </div>

                            {/* Scorer name if provided */}
                            {event.scorerName && (
                              <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                                <span>Kicked by: <strong className="text-slate-700">{event.scorerName}</strong></span>
                              </p>
                            )}

                            {/* Elapsed quarter game-time info */}
                            <p className="text-[10px] font-mono text-slate-400">
                              Quarter {event.quarter} &bull; Simulated clock: {event.timestamp}
                            </p>
                          </div>
                        </div>

                        {/* Event score check info */}
                        <div className="text-right font-mono space-y-0.5 shrink-0 pl-2">
                          <p className="text-[10px] text-slate-400 font-bold uppercase">Result</p>
                          <p className="font-extrabold text-slate-800 text-xs">
                            {event.cumulativeScore.goals}.{event.cumulativeScore.behinds} ({event.cumulativeScore.total})
                          </p>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </AnimatePresence>
            </div>

            {/* Quick Helper Tip footer */}
            {events.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>*Scroll down to view earlier entries</span>
                <span className="italic">Latest score event at the top</span>
              </div>
            )}

          </div>

        </section>

          </div>
        )}

      </main>

      {/* Decorative footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 mt-16 text-center text-xs font-mono">
        <p>AFL SCOREBOARD & MATCH ANALYZER &bull; © 2026</p>
        <p className="text-[10px] text-slate-600 mt-1">Simulated metrics and calculations strictly follow Australian Football League scoring laws (+6 for Goal, +1 for Behind).</p>
      </footer>

    </div>
  );
}
