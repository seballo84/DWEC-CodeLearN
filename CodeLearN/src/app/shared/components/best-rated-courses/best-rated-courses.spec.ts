import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BestRatedCourses } from './best-rated-courses';

describe('BestRatedCourses', () => {
  let component: BestRatedCourses;
  let fixture: ComponentFixture<BestRatedCourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BestRatedCourses]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BestRatedCourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
