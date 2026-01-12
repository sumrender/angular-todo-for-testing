import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoListComponent } from './todo-list.component';
import { TodoService } from '../../services/todo.service';
import { BehaviorSubject } from 'rxjs';
import { Todo } from '../../models/todo.model';

describe('TodoListComponent', () => {
  let component: TodoListComponent;
  let fixture: ComponentFixture<TodoListComponent>;
  let mockTodoService: Partial<TodoService>;
  const todosSubject = new BehaviorSubject<Todo[]>([]);

  beforeEach(async () => {
    mockTodoService = {
      todos$: todosSubject.asObservable(),
      addTodo: jest.fn(),
      deleteTodo: jest.fn(),
      toggleTodo: jest.fn(),
      updateTodo: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [TodoListComponent],
      providers: [
        { provide: TodoService, useValue: mockTodoService }
      ]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TodoListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render todos from service', () => {
    const mockTodos: Todo[] = [
      { id: '1', title: 'Todo 1', completed: false },
      { id: '2', title: 'Todo 2', completed: true }
    ];
    todosSubject.next(mockTodos);
    fixture.detectChanges();
    
    const items = fixture.nativeElement.querySelectorAll('app-todo-item');
    expect(items.length).toBe(2);
  });

  it('should call service.addTodo when adding', () => {
    component.addTodo('New Todo');
    expect(mockTodoService.addTodo).toHaveBeenCalledWith('New Todo');
  });

  it('should call service.deleteTodo when deleting', () => {
    component.deleteTodo('123');
    expect(mockTodoService.deleteTodo).toHaveBeenCalledWith('123');
  });
});
