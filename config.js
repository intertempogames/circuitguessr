// Settings for TrackMap. This is the only file to edit when the game moves or the database is ready.
const CONFIG={
  // The date of daily #1. Set it to the day the mates' test starts, so the questions are dealt from a fresh pack.
  first:'2026-12-30',
  // Where the game lives. Challenge and league links point to whatever address it's being played at.
  site:location.origin+location.pathname,
  // Supabase project address and publishable key (both are meant to be public).
  // While they're empty, the League tab shows a made-up sample league.
  url:'',
  key:'',
};
