export interface AFLTeam {
  id: string;
  name: string;
  nickname: string;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  goldAccent?: boolean; // For teams like Brisbane, West Coast, Adelaide that use gold/yellow accents
  logoUrl?: string;
}

export type ScoreType = 'goal' | 'behind';

export interface ScoringEvent {
  id: string;
  timestamp: string; // Clock or game time
  teamId: string;
  teamName: string;
  type: ScoreType;
  points: number;
  scorerName?: string;
  notes?: string;
  quarter: number;
  elapsedSeconds?: number; // Seconds since quarter start
  absoluteSeconds?: number; // Seconds since match start (cumulative across quarters)
  cumulativeScore: {
    goals: number;
    behinds: number;
    total: number;
  };
}

export interface TeamScoreState {
  goals: number;
  behinds: number;
  total: number;
  quarterScores: {
    [quarter: number]: {
      goals: number;
      behinds: number;
      total: number;
    };
  };
}

export interface MatchState {
  team1Id: string;
  team2Id: string;
  team1Score: TeamScoreState;
  team2Score: TeamScoreState;
  currentQuarter: number; // 1, 2, 3, 4
  events: ScoringEvent[];
  isMatchActive: boolean;
  matchDurationSeconds: number; // For clean elapsed simulation time
}
