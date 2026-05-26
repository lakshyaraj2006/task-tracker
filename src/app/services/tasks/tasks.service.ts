import { Injectable } from '@angular/core';
import { LocalStorageService } from '../local-storage/local-storage.service';
import { Task } from '../../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  tasks: Task[] = [];

  constructor(private localStorage: LocalStorageService) {
    this.loadTasks();
  }

  loadTasks() {
    this.tasks = this.localStorage.get<Task[]>('task-tracker') || [];
  }

  saveTasks() {
    this.localStorage.set<Task[]>('task-tracker', this.tasks);
  }

  addTask(taskData: Pick<Task, "body" | "dueDate">) {
    this.tasks = [
      ...this.tasks,
      {
        id: crypto.randomUUID(),
        ...taskData,
        isComplete: false,
        created: new Date().toDateString()
      }
    ]
    this.saveTasks();
  }

  deleteTask(id: string) {
    this.tasks = this.tasks.filter(task => task.id !== id);
    this.saveTasks();
  }

  toggleComplete(id: string) {
    this.tasks = this.tasks.map(task => {
      if (task.id === id) {
        return { ...task, isComplete: !task.isComplete }
      }
      return task;
    });
    this.saveTasks();
  }

  clearTasks() {
    this.localStorage.clear('task-tracker');
    this.tasks = [];
  }
}
