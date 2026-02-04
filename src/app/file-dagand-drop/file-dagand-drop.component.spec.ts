import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileDagandDropComponent } from './file-dagand-drop.component';

describe('FileDagandDropComponent', () => {
  let component: FileDagandDropComponent;
  let fixture: ComponentFixture<FileDagandDropComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FileDagandDropComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FileDagandDropComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
