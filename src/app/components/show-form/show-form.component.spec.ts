import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowForm } from './show-form.component';

describe('ShowForm', () => {
  let component: ShowForm;
  let fixture: ComponentFixture<ShowForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
