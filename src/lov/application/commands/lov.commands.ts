export interface CreateLovCommand {
  key: string;
  description: string;
  createdBy: number;
}

export interface UpdateLovCommand {
  key?: string;
  description?: string;
  updatedBy: number;
}

export interface CreateLovDetailCommand {
  name: string;
  detail: string;
  createdBy: number;
}

export interface UpdateLovDetailCommand {
  name?: string;
  detail?: string;
  updatedBy: number;
}
