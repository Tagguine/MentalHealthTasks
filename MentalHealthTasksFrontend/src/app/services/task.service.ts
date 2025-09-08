import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task';
import { StatutTask } from '../models/statut-task.enum';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private baseUrl = 'https://localhost:7077/api/tasks';

  constructor(private http: HttpClient) { }

  // GET : Récupérer toutes les tâches
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.baseUrl);
  }

  // POST : Ajouter une nouvelle tâche
  addTask(task: Task): Observable<Task> {
    return this.http.post<Task>(this.baseUrl, task);
  }

  // PATCH : Modifier le statut d’une tâche
  updateTaskStatus(id: number, newStatus: StatutTask): Observable<Task> {
    return this.http.patch<Task>(`${this.baseUrl}/${id}`, JSON.stringify(newStatus), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

}
