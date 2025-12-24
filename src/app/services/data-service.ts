import {computed, Injectable, signal} from '@angular/core';
import {Show} from '../model/show';


@Injectable({
  providedIn: 'root',
})
export class DataService {

  private readonly _shows = signal<Show[]>([
    { id: 1, title: 'Vikings' },
    { id: 2, title: 'Friends' },
    { id: 3, title: 'Downton Abbey' },
    { id: 4, title: 'The Witcher' },
    { id: 5, title: 'Versuch' },
  ]);

  // Computed Signal für nächste freie ID
  readonly nextId = computed(() => {
    const list = this._shows();
    if (!list.length)
      return 1;
    return list[list.length - 1].id + 1; // Letzte Show + 1
  });

  readonly shows = this._shows.asReadonly();

  addShow(show: Show): boolean {
    if (this.isDuplicatedTitle(show.title)) {
      return false;
    }

    this._shows.update(list => [...list, show]);
    return true;
  }

  isDuplicatedTitle(title: string): boolean {
    const normalized = title.trim().toLowerCase();
    return this._shows().some(show => show.title.toLowerCase() === normalized);
  }

  deleteShow(show: Show): void{
    this._shows.update(list => list.filter(s => s.id != show.id));
  }

  updateShow(updatedShow: Show): void {
    this._shows.update(list =>
      list.map(show =>
        show.id === updatedShow.id
          ? { ...show, ...updatedShow }
          : show
      )
    );
  }
}
