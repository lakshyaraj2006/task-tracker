import { Component } from '@angular/core';
import { AddTaskComponent } from './add-task/add-task.component';
import { TasksService } from '../../services/tasks/tasks.service';
import { Task } from '../../models/task.model';
import { TaskComponent } from './task/task.component';

@Component({
  selector: 'app-tasks',
  imports: [AddTaskComponent, TaskComponent],
  templateUrl: './tasks.component.html'
})
export class TasksComponent {
  constructor (private tasksService: TasksService) {};
  
  get tasks() {
    return this.tasksService.tasks;
  }

  onClearTasks() {
    this.tasksService.clearTasks();
  }
}
