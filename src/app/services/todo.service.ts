import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todosSubject = new BehaviorSubject<Todo[]>([]);
  todos$ = this.todosSubject.asObservable();

  constructor() { }

  getTodos(): Observable<Todo[]> {
    return this.todos$;
  }

  addTodo(title: string): void {
    const currentTodos = this.todosSubject.value;
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      completed: false
    };
    this.todosSubject.next([...currentTodos, newTodo]);
  }

  updateTodo(id: string, updates: Partial<Todo>): void {
    const currentTodos = this.todosSubject.value;
    const updatedTodos = currentTodos.map(todo =>
      todo.id === id ? { ...todo, ...updates } : todo
    );
    this.todosSubject.next(updatedTodos);
  }

  deleteTodo(id: string): void {
    const currentTodos = this.todosSubject.value;
    const updatedTodos = currentTodos.filter(todo => todo.id !== id);
    this.todosSubject.next(updatedTodos);
  }

  toggleTodo(id: string): void {
    const currentTodos = this.todosSubject.value;
    const todoToToggle = currentTodos.find(t => t.id === id);
    if (todoToToggle) {
      this.updateTodo(id, { completed: !todoToToggle.completed });
    }
  }
}
