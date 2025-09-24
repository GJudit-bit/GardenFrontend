import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicDataEditorComponent } from './basic-data-editor.component';

describe('BasicDataEditorComponent', () => {
  let component: BasicDataEditorComponent;
  let fixture: ComponentFixture<BasicDataEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BasicDataEditorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicDataEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
