import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminDestinasi } from './admin-destinasi';

describe('AdminDestinasi', () => {
  let component: AdminDestinasi;
  let fixture: ComponentFixture<AdminDestinasi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminDestinasi],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminDestinasi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
