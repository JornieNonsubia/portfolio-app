import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoToy } from './todo-toy';

describe('TodoToy', () => {
  let component: TodoToy;
  let fixture: ComponentFixture<TodoToy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoToy],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoToy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
