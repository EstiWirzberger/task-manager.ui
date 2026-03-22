import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
})
export class TaskListComponent {

  @Input() tasks: Task[] = [];
  @Input() isLoading = false;
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<number>();

  onEdit(task: Task) {
    this.edit.emit(task);
  }

  onDelete(id: number) {
    this.delete.emit(id);
  }

  getPriorityClass(priority: string) {
    switch (priority) {
      case 'גבוהה':
        return 'badge bg-danger';
      case 'בינונית':
        return 'badge bg-warning text-dark';
      case 'נמוכה':
        return 'badge bg-success';
      default:
        return 'badge bg-secondary';
    }
  }

  getStatusClass(status: string) {
    switch (status) {
      case 'הושלמה':
        return 'badge bg-success';
      case 'בתהליך':
        return 'badge bg-info text-dark';
      case 'ממתינה':
        return 'badge bg-secondary';
      default:
        return 'badge bg-light text-dark';
    }
  }
}