import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
})
export class TaskFormComponent implements OnChanges {
  @Input() isSaving = false;
  @Input() selectedTask: Task | null = null;
  @Output() save = new EventEmitter<Task>();

  form!: FormGroup;
  isEditMode = false;

  constructor(private fb: FormBuilder) {
    this.createForm();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedTask']) {
      if (this.selectedTask) {
        this.form.patchValue(this.selectedTask);
        this.isEditMode = true;
        this.form.markAsPristine();
      } else {
        this.resetForm();
      }
    }

    if (changes['isSaving']) {
      if (this.isSaving) {
        this.form.disable();
      } else {
        this.form.enable();
      }
    }
  }

  createForm() {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      priority: ['בינונית'],
      dueDate: ['', Validators.required],
      status: ['ממתינה']
    });
  }

  get f() {
    return this.form.controls;
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const rawValue = this.form.getRawValue();

    const task: Task = {
      id: this.selectedTask ? this.selectedTask.id : 0,
      ...rawValue
    };

    this.save.emit(task);
  }

  resetForm() {
    this.form.reset({
      title: '',
      description: '',
      priority: 'בינונית',
      dueDate: '',
      status: 'ממתינה'
    });

    this.isEditMode = false;
    this.form.enable();
  }
}