import { useEffect, useState } from 'react';
import { LIVE_CONFIG } from '../data/portfolioData';

export interface GitHubActivity {
  repo: string;
  repoUrl: string;
  message: string;
  timeAgo: string;
}

export interface LanyardPresence {
  discordStatus: 'online' | 'idle' | 'dnd' | 'offline';
  listeningToSpotify: boolean;
  spotify?: {
    song: string;
    artist: string;
    albumArtUrl: string;
    trackUrl: string;
  };
}

function formatTimeAgo(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export function useLivePresence() {
  const [github, setGithub] = useState<GitHubActivity | null>(null);
  const [lanyard, setLanyard] = useState<LanyardPresence | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchGitHub() {
      const cacheKey = `gh_activity_${LIVE_CONFIG.githubUsername}`;
      try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached) as { ts: number; data: GitHubActivity };
          if (Date.now() - parsed.ts < 5 * 60 * 1000) {
            if (!cancelled) setGithub(parsed.data);
            return;
          }
        }
      } catch {
        // ignore storage errors
      }

      try {
        const res = await fetch(
          `https://api.github.com/users/${LIVE_CONFIG.githubUsername}/events/public?per_page=10`
        );
        if (!res.ok) return;
        const events = (await res.json()) as Array<{
          type: string;
          created_at: string;
          repo?: { name: string };
          payload?: { commits?: Array<{ message: string }> };
        }>;

        const push = events.find((e) => e.type === 'PushEvent' && e.repo?.name) ?? events[0];
        if (!push?.repo?.name) return;

        const shortRepo = push.repo.name.split('/')[1] ?? push.repo.name;
        const msg = push.payload?.commits?.[0]?.message?.split('\n')[0] ?? 'pushed code';
        const data: GitHubActivity = {
          repo: shortRepo,
          repoUrl: `https://github.com/${push.repo.name}`,
          message: msg,
          timeAgo: formatTimeAgo(push.created_at),
        };

        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data }));
        } catch {
          // ignore
        }
        if (!cancelled) setGithub(data);
      } catch {
        // fail silently on offline/rate-limit
      }
    }

    async function fetchLanyard() {
      if (!LIVE_CONFIG.discordUserId) return;
      try {
        const res = await fetch(
          `https://api.lanyard.rest/v1/users/${LIVE_CONFIG.discordUserId}`
        );
        if (!res.ok) return;
        const json = (await res.json()) as {
          success: boolean;
          data?: {
            discord_status: 'online' | 'idle' | 'dnd' | 'offline';
            listening_to_spotify: boolean;
            spotify?: {
              song: string;
              artist: string;
              album_art_url: string;
              track_id: string;
            };
          };
        };
        if (!json.success || !json.data || cancelled) return;

        setLanyard({
          discordStatus: json.data.discord_status,
          listeningToSpotify: json.data.listening_to_spotify,
          spotify: json.data.spotify
            ? {
                song: json.data.spotify.song,
                artist: json.data.spotify.artist,
                albumArtUrl: json.data.spotify.album_art_url,
                trackUrl: `https://open.spotify.com/track/${json.data.spotify.track_id}`,
              }
            : undefined,
        });
      } catch {
        // fail silently
      }
    }

    fetchGitHub();
    fetchLanyard();
    const timer = LIVE_CONFIG.discordUserId ? setInterval(fetchLanyard, 30000) : undefined;

    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
    };
  }, []);

  return { github, lanyard };
}
