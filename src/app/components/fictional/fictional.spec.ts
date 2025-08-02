import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fictional } from './fictional';

describe('Fictional', () => {
  let component: Fictional;
  let fixture: ComponentFixture<Fictional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Fictional]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fictional);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
