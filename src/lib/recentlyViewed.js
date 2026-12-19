import { TRACKED_CARS } from './trackedCars.js';

const RECENT_KEY = 'velociaRecent';
const LOG_KEY = 'velociaViewLog';
const MAX_RECENT = 6;
const MAX_LOG = 200;

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable (private mode / quota) - ignore */
  }
}

// Older saved entries used "audi-rs7.html"; normalise them to "/audi-rs7".
export function normalizePath(link = '') {
  const clean = link
    .split(/[?#]/)[0]
    .replace(/\.html$/, '')
    .replace(/^\/?/, '/');
  return clean === '/index' ? '/' : clean;
}

export function getRecent() {
  return read(RECENT_KEY).map((entry) => ({ ...entry, link: normalizePath(entry.link) }));
}

export function getViewLog() {
  return read(LOG_KEY).map((entry) => ({ ...entry, link: normalizePath(entry.link) }));
}

export function clearRecent() {
  try {
    localStorage.removeItem(RECENT_KEY);
  } catch {
    /* ignore */
  }
}

export function trackView(pathname) {
  const path = normalizePath(pathname);
  const car = TRACKED_CARS[path];
  if (!car) return;

  const entry = { ...car, link: path, time: Date.now() };
  const recent = getRecent().filter((c) => c.link !== path);
  recent.unshift(entry);
  write(RECENT_KEY, recent.slice(0, MAX_RECENT));

  const log = getViewLog();
  log.unshift({ link: path, name: car.name, time: Date.now() });
  write(LOG_KEY, log.slice(0, MAX_LOG));
}

export function timeAgo(time) {
  const seconds = Math.max(1, Math.floor((Date.now() - time) / 1000));
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  return `${days} ${days === 1 ? 'day' : 'days'} ago`;
}

// The admin dashboard script reads view stats through this object.
if (typeof window !== 'undefined') {
  window.VelociaRecent = { cars: TRACKED_CARS, getRecent, getLog: getViewLog };
}
