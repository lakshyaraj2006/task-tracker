import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../../../services/tasks/tasks.service';

@Component({
  selector: 'app-add-task',
  imports: [FormsModule],
  templateUrl: './add-task.component.html'
})
export class AddTaskComponent {
  enteredBody = '';
  enteredDueDate = '';

  constructor(private tasksService: TasksService) { };

  onSubmit() {
    this.tasksService.addTask({
      body: this.enteredBody,
      dueDate: this.enteredDueDate
    })
    this.enteredBody = '';
    this.enteredDueDate = '';
  }
}
