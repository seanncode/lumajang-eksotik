import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Jelajah } from './jelajah';

describe('Jelajah', () => {
  let component: Jelajah;
  let fixture: ComponentFixture<Jelajah>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jelajah],
    }).compileComponents();

    fixture = TestBed.createComponent(Jelajah);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
