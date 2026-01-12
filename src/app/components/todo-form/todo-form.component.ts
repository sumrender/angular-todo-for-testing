import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-form.component.html',
  styleUrl: './todo-form.component.css'
})
export class TodoFormComponent {
  title = '';
  @Output() add = new EventEmitter<string>();

  onSubmit(): void {
    if (this.title.trim()) {
      this.add.emit(this.title);
      this.title = '';
    }
  }
}
