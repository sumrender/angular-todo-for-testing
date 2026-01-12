import { TestBed } from '@angular/core/testing';
import { TodoService } from './todo.service';
import { Todo } from '../models/todo.model';

describe('TodoService', () => {
  let service: TodoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a todo', (done) => {
    service.addTodo('Test Todo');
    service.todos$.subscribe(todos => {
      expect(todos.length).toBe(1);
      expect(todos[0].title).toBe('Test Todo');
      expect(todos[0].completed).toBe(false);
      expect(todos[0].id).toBeDefined();
      done();
    });
  });

  it('should delete a todo', () => {
    service.addTodo('Todo 1');
    let todoId = '';
    service.todos$.subscribe(todos => {
        if (todos.length > 0) todoId = todos[0].id;
    }).unsubscribe();

    service.deleteTodo(todoId);
    
    service.todos$.subscribe(todos => {
      expect(todos.length).toBe(0);
    });
  });

  it('should toggle a todo', () => {
      service.addTodo('Todo 1');
      let todoId = '';
      service.todos$.subscribe(todos => {
          if (todos.length > 0) todoId = todos[0].id;
      }).unsubscribe();

      service.toggleTodo(todoId);
      
      service.todos$.subscribe(todos => {
          expect(todos[0].completed).toBe(true);
      });
  });

  it('should update a todo', () => {
    service.addTodo('Old Title');
    let todoId = '';
    service.todos$.subscribe(todos => {
        if (todos.length > 0) todoId = todos[0].id;
    }).unsubscribe();

    service.updateTodo(todoId, { title: 'New Title' });

    service.todos$.subscribe(todos => {
        expect(todos[0].title).toBe('New Title');
    });
  });
});
