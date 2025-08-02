import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nonfictional } from './nonfictional';

describe('Nonfictional', () => {
  let component: Nonfictional;
  let fixture: ComponentFixture<Nonfictional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Nonfictional]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nonfictional);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
