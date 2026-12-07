import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-my-tool-bar',
  imports: [MatToolbarModule, RouterLink],
  templateUrl: './my-tool-bar.html',
  styleUrl: './my-tool-bar.scss',
})
export class MyToolBar {}
