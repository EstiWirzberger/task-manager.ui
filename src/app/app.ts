import { Task } from './models/task.model';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { TaskService } from './services/task.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskFormComponent, TaskListComponent, CommonModule],
  templateUrl: './app.html',
})
export class App implements OnInit {
  tasks: Task[] = [];
  selectedTask: Task | null = null;
  isLoading = false;
  isSaving = false;
  isBusy = false;

  constructor(
    private taskService: TaskService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.isLoading = true;
    this.isBusy = true;

    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = [...data];
        this.isLoading = false;
        this.isBusy = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('loadTasks error:', err);
        this.isLoading = false;
        this.isBusy = false;
        this.cdr.detectChanges();
      }
    });
  }

  onSave(task: Task) {
    this.isSaving = true;
    this.isBusy = true;

    const request = task.id
      ? this.taskService.updateTask(task)
      : this.taskService.addTask(task);

    request.subscribe({
      next: () => {
        this.selectedTask = null;
        this.isSaving = false;
        this.loadTasks();
        alert('הפעולה בוצעה בהצלחה');
      },
      error: (err) => {
        console.error('onSave error:', err);
        this.isSaving = false;
        this.isBusy = false;
        this.cdr.detectChanges();
      }
    });
  }

  onEdit(task: Task) {
    this.selectedTask = task;
  }

  onDelete(id: number) {
    this.isLoading = true;
    this.isBusy = true;

    this.taskService.deleteTask(id).subscribe({
      next: () => {
        if (this.selectedTask?.id === id) {
          this.selectedTask = null;
        }
        this.loadTasks();
      },
      error: (err) => {
        console.error('onDelete error:', err);
        this.isLoading = false;
        this.isBusy = false;
        this.cdr.detectChanges();
      }
    });
  }
}