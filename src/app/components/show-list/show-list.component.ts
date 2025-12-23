import {Component, Input, input, Signal, WritableSignal} from '@angular/core';
import {Show} from '../../model/show';

@Component({
  selector: 'app-show-list',
  standalone: true,
  imports: [],
  templateUrl: './show-list.component.html',
  styleUrls: ['./show-list.component.css']
})
export class ShowListComponent {
  shows = input<Show[]>();  // => InputSignal<Show[]>

}
