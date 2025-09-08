import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task.service';
import { Task } from '../models/task';
import { StatutTask } from '../models/statut-task.enum';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  newTask: Task = {
    titre: '',
    description: '',
    statut: StatutTask.A_Faire,
    utilisateurAssigne: ''
  };

  statutEnum = StatutTask;
  statutValues = Object.values(StatutTask);

  statutLabels: { [key: string]: string } = {
    A_Faire: 'À faire',
    En_Cours: 'En cours',
    Complete: 'Complété'
  };


  constructor(private taskService: TaskService, private toastr: ToastrService) { }

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe(tasks => this.tasks = tasks);
  }

  addTask() {
    if (!this.newTask.titre.trim()) return;

    this.taskService.addTask(this.newTask).subscribe(task => {
      this.tasks.push(task);
      this.newTask = {
        titre: '',
        description: '',
        statut: StatutTask.A_Faire,
        utilisateurAssigne: ''
      };
        this.toastr.success('Nouvelle tâche ajoutée avec succès !')
    });
  }

  onStatusChange(taskId: number, newStatusStr: string): void {
    const newStatus = newStatusStr as StatutTask;
    this.taskService.updateTaskStatus(taskId, newStatus).subscribe({
      next: updatedTask => {
        const index = this.tasks.findIndex(t => t.id === taskId);
        if (index !== -1) {
          this.tasks[index].statut = updatedTask.statut;
        }
        this.toastr.success('Statut de la tâche mis à jour !')
      },
      error: err => console.error('Erreur modification statut:', err)
    });
  }

}
