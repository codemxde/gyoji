export type ViewCategory = true | false;

export type Project = {
  id: number;
  name: string;
};

export type Category = {
  id: number;
  projectID: number;
  name: string;
};

export type Status = "todo" | "inProgress" | "completed";

export type Task = {
  id: number;
  projectID: number;
  categoryID: number;
  description: string;
  status: Status;
};
