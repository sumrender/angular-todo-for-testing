import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoFormComponent } from './todo-form.component';
import { By } from '@angular/platform-browser';

describe('TodoFormComponent', () => {
  let component: TodoFormComponent;
  let fixture: ComponentFixture<TodoFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TodoFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit add event with valid title', () => {
    jest.spyOn(component.add, 'emit');
    component.title = 'New Todo';
    component.onSubmit();
    expect(component.add.emit).toHaveBeenCalledWith('New Todo');
    expect(component.title).toBe('');
  });

  it('should not emit add event with empty title', () => {
    jest.spyOn(component.add, 'emit');
    component.title = '   ';
    component.onSubmit();
    expect(component.add.emit).not.toHaveBeenCalled();
  });

  it('should disable button when title is empty', () => {
    const btn = fixture.debugElement.query(By.css('button')).nativeElement;
    expect(btn.disabled).toBeTruthy();
    component.title = 'Some text';
    fixture.detectChanges();
    expect(btn.disabled).toBeFalsy();
  });
});
