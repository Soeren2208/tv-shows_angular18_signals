import {Injectable, signal} from '@angular/core';
import {Show} from '../model/show';


@Injectable({
  providedIn: 'root',
})
export class DataService {
  readonly shows = signal<Show[]>([
    { id: 1, title: 'Vikings' },
    { id: 2, title: 'Friends' },
    { id: 3, title: 'Downton Abbey' },
    { id: 4, title: 'The Witcher' },
    { id: 5, title: 'Versuch' },
  ]);
}
