import {Component, Input, input, output, signal, Signal, WritableSignal} from '@angular/core';
import {Show} from '../../model/show';
import {DataService} from '../../services/data-service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-show-list',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './show-list.component.html',
  styleUrls: ['./show-list.component.css']
})
export class ShowListComponent {
  shows = input<Show[]>();
  editingShowId = signal<number | null>(null);
  editShow = signal<Show | null>(null);
  selectedShow = output<Show>();

  constructor(public dataService: DataService) {}

  edit(show: Show) {
    this.editingShowId.set(show.id);
    this.editShow.set({ ...show });
  }

  onEditTitle(value: string) {
    this.editShow.update(show =>
      show ? { ...show, title: value } : show
    );
  }

  saveEditShow() {
    const show = this.editShow();
    if (!show) {
      return;
    }
    this.dataService.updateShow(show);
    this.editShow.set(null);
    this.editingShowId.set(null);
  }

  delete(show: Show){
    this.dataService.deleteShow(show);
  }

  select(show: Show) {
    this.selectedShow.emit(show);
  }
}
