import { Component, Input } from '@angular/core';
import { Task } from '../../../models/task.model';
import { TasksService } from '../../../services/tasks/tasks.service';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
})
export class TaskComponent {
  @Input() task!: Task;

  constructor(private tasksService: TasksService) { };

  onToggleComplete(id: string) {
    this.tasksService.toggleComplete(id);
  }
  
  onDelete(id: string) {
    this.tasksService.deleteTask(id);
  }
}
