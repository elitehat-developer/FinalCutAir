import { create } from "zustand";
import * as FileSystem from "expo-file-system";
import { nanoid } from "../utils/nanoid";

export type ProjectMedia = {
  id: string;
  uri: string;
  type: "video" | "image" | "audio";
  durationMs?: number;
  thumbnailUri?: string;
};

export type TimelineClip = {
  id: string;
  mediaId: string;
  startMs: number;
  endMs: number;
};

export type Project = {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  media: ProjectMedia[];
  timeline: TimelineClip[];
};

type ProjectsState = {
  projects: Project[];
  activeProjectId?: string;
  createProject: () => void;
  openProject: (id: string) => void;
  updateProject: (id: string, updater: (p: Project) => Project) => void;
};

const PROJECTS_FILE = FileSystem.documentDirectory + "projects.json";

export const useProjectsStore = create<ProjectsState>((set, get) => ({
  projects: [],
  createProject: () => {
    const now = Date.now();
    const p: Project = {
      id: nanoid(),
      name: `Untitled ${new Date(now).toLocaleString()}`,
      createdAt: now,
      updatedAt: now,
      media: [],
      timeline: [],
    };
    set((s) => ({ projects: [p, ...s.projects], activeProjectId: p.id }));
    saveProjects(get().projects).catch(() => {});
  },
  openProject: (id) => set({ activeProjectId: id }),
  updateProject: (id, updater) => {
    set((s) => {
      const projects = s.projects.map((p) =>
        p.id === id ? { ...updater(p), updatedAt: Date.now() } : p
      );
      saveProjects(projects).catch(() => {});
      return { projects };
    });
  },
}));

async function saveProjects(projects: Project[]) {
  try {
    await FileSystem.writeAsStringAsync(
      PROJECTS_FILE,
      JSON.stringify(projects)
    );
  } catch {}
}
