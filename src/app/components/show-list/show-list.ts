import {Component, input} from '@angular/core';
import {Show} from '../../model/show';

@Component({
  selector: 'app-show-list',
  standalone: true,
  imports: [],
  templateUrl: './show-list.html',
  styleUrl: './show-list.css',
})
export class ShowList {
  readonly shows = input.required<Show[]>();
}
