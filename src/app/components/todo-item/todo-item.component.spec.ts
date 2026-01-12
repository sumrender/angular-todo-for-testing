import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoItemComponent } from './todo-item.component';
import { Todo } from '../../models/todo.model';
import { By } from '@angular/platform-browser';

describe('TodoItemComponent', () => {
  let component: TodoItemComponent;
  let fixture: ComponentFixture<TodoItemComponent>;
  const mockTodo: Todo = { id: '1', title: 'Test Todo', completed: false };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoItemComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TodoItemComponent);
    component = fixture.componentInstance;
    component.todo = mockTodo;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display todo title', () => {
    const titleEl = fixture.debugElement.query(By.css('.title')).nativeElement;
    expect(titleEl.textContent).toContain('Test Todo');
  });

  it('should emit toggle event on checkbox click', () => {
    jest.spyOn(component.toggle, 'emit');
    const checkbox = fixture.debugElement.query(By.css('input[type="checkbox"]')).nativeElement;
    checkbox.click();
    expect(component.toggle.emit).toHaveBeenCalledWith('1');
  });

  it('should emit delete event on delete button click', () => {
    jest.spyOn(component.delete, 'emit');
    const btn = fixture.debugElement.query(By.css('.delete-btn')).nativeElement;
    btn.click();
    expect(component.delete.emit).toHaveBeenCalledWith('1');
  });

  it('should switch to edit mode on dblclick', () => {
    const titleEl = fixture.debugElement.query(By.css('.title'));
    titleEl.triggerEventHandler('dblclick', null);
    fixture.detectChanges();
    expect(component.isEditing).toBeTruthy();
    const input = fixture.debugElement.query(By.css('.edit-input'));
    expect(input).toBeTruthy();
  });
});
