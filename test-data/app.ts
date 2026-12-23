// VERIFY EVERY VALUE IN THIS FILE against the real site (npm run codegen).
export const paths = {
  login: '/login',
  planner: '/dashboard',
  history: '/history',
  profile: '/profile',
};

export const api = {
  routes: /\/api\/.*route/i,
  history: /\/api\/.*(trips|history|journeys)/i,
  profile: /\/api\/.*(profile|user|preferences)/i,
};

export const places = {
  origin: 'Cebu IT Park',
  destination: 'SM City Cebu',
  nonsense: 'zzqxv-not-a-place-0000',
  overseas: 'Reykjavik, Iceland',
};
