import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Religious } from './religious';

describe('Religious', () => {
  let component: Religious;
  let fixture: ComponentFixture<Religious>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Religious]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Religious);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
