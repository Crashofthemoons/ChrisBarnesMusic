import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Epk } from './epk';

describe('Epk', () => {
  let component: Epk;
  let fixture: ComponentFixture<Epk>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Epk],
    }).compileComponents();

    fixture = TestBed.createComponent(Epk);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
