import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideRouter, RouterOutlet } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ViewComponent } from './view.component';

describe('ViewComponent', () => {
  let component: ViewComponent;
  let fixture: ComponentFixture<ViewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ViewComponent],
      imports: [RouterOutlet, SharedModule],
      providers: [provideRouter([])]
    });
    fixture = TestBed.createComponent(ViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
