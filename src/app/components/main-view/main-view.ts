import {Component, Signal} from '@angular/core';
import {ShowList} from '../show-list/show-list';
import {DataService} from '../../services/data-service';
import {Show} from '../../model/show';

@Component({
  selector: 'app-main-view',
  standalone: true,
  imports: [
    ShowList
  ],
  templateUrl: './main-view.html',
  styleUrl: './main-view.css',
})
export class MainView {
  get shows(): Signal<Show[]> {
    return this.dataService.shows;
  }

  constructor(private dataService: DataService) {}

}
