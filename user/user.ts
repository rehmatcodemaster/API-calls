import { Component } from '@angular/core';
import { log } from 'console';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @input() counter!: number;
  constructor() {
    console.log('User component created');
  }
  ngOnInit() {
    console.log('User component initialized');
  }
  ngOnDestroy() {
    console.log('User component destroyed');
  }
}
