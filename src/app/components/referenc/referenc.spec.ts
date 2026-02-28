import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Referenc } from './referenc';

describe('Referenc', () => {
  let component: Referenc;
  let fixture: ComponentFixture<Referenc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Referenc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Referenc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
