import { StatutTask } from './statut-task.enum';

export interface Task {
  id?: number;
  titre: string;
  description: string;
  statut: StatutTask;
  utilisateurAssigne: string;
}
