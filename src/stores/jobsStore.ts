import { create } from 'zustand';
import { mockJobPosts, type JobPost } from '@/lib/mockData';

interface JobsState {
  jobs: JobPost[];
  addJob: (job: JobPost) => void;
  incrementBids: (jobPostId: string) => void;
}

const STORAGE_KEY = 'workio-user-jobs';

function loadUserJobs(): JobPost[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as JobPost[]) : [];
  } catch {
    return [];
  }
}

function saveUserJobs(jobs: JobPost[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs.filter((j) => j.id.startsWith('user-'))));
  } catch {
    // native: localStorage not available, session-only state is fine
  }
}

const savedUserJobs = loadUserJobs();
const savedIds = new Set(savedUserJobs.map((j) => j.id));
const initialJobs: JobPost[] = [
  ...savedUserJobs,
  ...mockJobPosts.filter((j) => !savedIds.has(j.id)),
];

export const useJobsStore = create<JobsState>((set) => ({
  jobs: initialJobs,

  addJob: (job) =>
    set((state) => {
      const next = [job, ...state.jobs];
      saveUserJobs(next);
      return { jobs: next };
    }),

  incrementBids: (jobPostId) =>
    set((state) => ({
      jobs: state.jobs.map((j) => (j.id === jobPostId ? { ...j, bids: j.bids + 1 } : j)),
    })),
}));
