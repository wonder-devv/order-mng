import {AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import {FormControl} from '@angular/forms';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
})
export class InputComponent implements OnInit, AfterViewInit {
  @Input() type: 'text' | 'number' | 'email' | 'password' = 'text';
  @Input() name = 'name';
  @Input() placeholder = '';
  @Input() c: FormControl = new FormControl();
  private innerValue: any = '';
  @ViewChild('input')  inputRef: ElementRef;

  constructor() { }

  ngOnInit() {}

  // Lifecycle hook. angular.io for more info
  ngAfterViewInit(){
    // set placeholder default value when no input given to pH property
    if (this.placeholder === undefined){
      this.placeholder = 'Enter ';
    }

    // RESET the custom input form control UI when the form control is RESET
    this.c.valueChanges.subscribe(() => {
          // check condition if the form control is RESET
          if (this.c.value === '' || this.c.value == null) {
            this.innerValue = '';
            this.inputRef.nativeElement.value = '';
          }
        }
    );
  }
}
