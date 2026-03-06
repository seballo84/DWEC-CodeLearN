import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseTrash } from './course-trash';

describe('CourseTrash', () => {
  let component: CourseTrash;
  let fixture: ComponentFixture<CourseTrash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseTrash]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourseTrash);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
