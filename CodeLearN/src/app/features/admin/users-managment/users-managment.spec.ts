import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsersManagment } from './users-managment';

describe('UsersManagment', () => {
  let component: UsersManagment;
  let fixture: ComponentFixture<UsersManagment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersManagment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsersManagment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
