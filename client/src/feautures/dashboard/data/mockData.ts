import type { Category, Project, Task } from "../types";

export const allProjects: Project[] = [
  { id: 0, name: "default" },
  { id: 1, name: "work" },
  { id: 2, name: "house" },
];

export const allCategories: Category[] = [
  {
    id: 0,
    projectID: 0,
    name: "dsa",
  },
  {
    id: 1,
    projectID: 0,
    name: "generative ai",
  },
  {
    id: 2,
    projectID: 1,
    name: "daily tasks",
  },
  {
    id: 3,
    projectID: 1,
    name: "learning track",
  },
  {
    id: 4,
    projectID: 1,
    name: "development goals",
  },
  {
    id: 5,
    projectID: 2,
    name: "kitchen",
  },
  {
    id: 6,
    projectID: 2,
    name: "room",
  },
];

export const allTasks: Task[] = [
  // untitled, dsa [0, 0]
  {
    id: 10,
    projectID: 0,
    categoryID: 0,
    description: "attempt and learn tower of hanio problems in recursion",
    status: "todo",
  },
  {
    id: 11,
    projectID: 0,
    categoryID: 0,
    description: "finish module problems for modular arithmetic and GDC",
    status: "inProgress",
  },
  {
    id: 12,
    projectID: 0,
    categoryID: 0,
    description: "finish module problems for lab session on hashing",
    status: "todo",
  },
  {
    id: 13,
    projectID: 0,
    categoryID: 0,
    description: "watch lecture on count sort and merge sort",
    status: "inProgress",
  },
  {
    id: 14,
    projectID: 0,
    categoryID: 0,
    description: "solve module problems on count sort and merge sort",
    status: "todo",
  },
  {
    id: 15,
    projectID: 0,
    categoryID: 0,
    description: "solve module problems for recursion",
    status: "completed",
  },
  {
    id: 16,
    projectID: 0,
    categoryID: 0,
    description: "solve module problems for bit manipulation",
    status: "completed",
  },

  // untitled, generative ai [0, 1]
  {
    id: 17,
    projectID: 0,
    categoryID: 1,
    description: "watch live nlp playlist by krish naik",
    status: "inProgress",
  },
  {
    id: 18,
    projectID: 0,
    categoryID: 1,
    description: "watch live deep learning playlist by krish naik",
    status: "todo",
  },
  {
    id: 19,
    projectID: 0,
    categoryID: 1,
    description: "watch advance nlp concepts video by krish naik",
    status: "todo",
  },

  // enterprise, daily tasks [1, 2]
  {
    id: 20,
    projectID: 1,
    categoryID: 2,
    description: "migrate aila frontend to modern react",
    status: "inProgress",
  },
  {
    id: 21,
    projectID: 1,
    categoryID: 2,
    description: "migrate km bot repository from cognizant studio to azure devops",
    status: "todo",
  },
  {
    id: 22,
    projectID: 1,
    categoryID: 2,
    description: "complete the ethics and compliance training",
    status: "completed",
  },
  {
    id: 23,
    projectID: 1,
    categoryID: 2,
    description: "complete the career milestone traning program by kalidoss",
    status: "todo",
  },

  // enterprise, learning track [1, 3]
  {
    id: 300,
    projectID: 1,
    categoryID: 3,
    description: "complete React patterns module (compound components, state reducer)",
    status: "inProgress",
  },
  {
    id: 301,
    projectID: 1,
    categoryID: 3,
    description: "finish TypeScript generics & utility types exercises",
    status: "todo",
  },
  {
    id: 302,
    projectID: 1,
    categoryID: 3,
    description: "watch system design lecture on caching and CDNs",
    status: "completed",
  },
  {
    id: 303,
    projectID: 1,
    categoryID: 3,
    description: "build demo: OAuth login with refresh token rotation",
    status: "inProgress",
  },
  {
    id: 304,
    projectID: 1,
    categoryID: 3,
    description: "read Clean Code (functions) and refactor sample module",
    status: "todo",
  },

  // enterprise, development goals [1, 4]
  {
    id: 305,
    projectID: 1,
    categoryID: 4,
    description: "draft quarterly development plan with measurable OKRs",
    status: "inProgress",
  },
  {
    id: 306,
    projectID: 1,
    categoryID: 4,
    description: "set up personal portfolio site and CI deploy",
    status: "todo",
  },
  {
    id: 307,
    projectID: 1,
    categoryID: 4,
    description: "contribute a bug fix to an open-source repo",
    status: "todo",
  },
  {
    id: 308,
    projectID: 1,
    categoryID: 4,
    description: "pair-program once a week with a teammate",
    status: "completed",
  },
  {
    id: 309,
    projectID: 1,
    categoryID: 4,
    description: "raise unit test coverage to 80% on aila frontend module",
    status: "inProgress",
  },

  // home, kitchen [2, 5]
  {
    id: 310,
    projectID: 2,
    categoryID: 5,
    description: "deep clean refrigerator and defrost freezer",
    status: "completed",
  },
  {
    id: 311,
    projectID: 2,
    categoryID: 5,
    description: "organize pantry with labeled bins",
    status: "inProgress",
  },
  {
    id: 312,
    projectID: 2,
    categoryID: 5,
    description: "replace under-cabinet light strips",
    status: "todo",
  },
  {
    id: 313,
    projectID: 2,
    categoryID: 5,
    description: "weekly meal prep — 3 lunches",
    status: "todo",
  },
  {
    id: 314,
    projectID: 2,
    categoryID: 5,
    description: "descale electric kettle",
    status: "completed",
  },

  // home, room [2, 6]
  {
    id: 315,
    projectID: 2,
    categoryID: 6,
    description: "assemble bedside table and cable-manage chargers",
    status: "inProgress",
  },
  {
    id: 316,
    projectID: 2,
    categoryID: 6,
    description: "launder and rotate bedding set",
    status: "completed",
  },
  {
    id: 317,
    projectID: 2,
    categoryID: 6,
    description: "mount blackout curtains",
    status: "todo",
  },
  {
    id: 318,
    projectID: 2,
    categoryID: 6,
    description: "declutter desk drawers",
    status: "todo",
  },
  {
    id: 319,
    projectID: 2,
    categoryID: 6,
    description: "touch-up paint near door frame",
    status: "inProgress",
  },
];
