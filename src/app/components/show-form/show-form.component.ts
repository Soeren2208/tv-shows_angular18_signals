import {Component, signal, WritableSignal, effect, ChangeDetectionStrategy, computed} from '@angular/core';
import {form, Field, required, submit} from '@angular/forms/signals';
import { DataService } from '../../services/data-service';
import { Show } from '../../model/show';

@Component({
  selector: 'app-show-form',
  standalone: true,
  imports: [Field],
  templateUrl: './show-form.component.html',
  styleUrls: ['./show-form.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ShowFormComponent {
  duplicatedTitle = computed(() => {
    const title = this.newShowModel().title;
    return title ? this.dataService.isDuplicatedTitle(title) : false;
  });

  newShowModel: WritableSignal<Show> = signal<Show>({
    id: 0,
    title: '',
  });

  showForm = form(this.newShowModel, (fieldPath) => {
    // Pflichtfeld
    required(fieldPath.title, { message: 'Titel ist verpflichtend!' });
  });

  constructor(public dataService: DataService) {
  }

  onSubmit(event: Event) {
    event.preventDefault();

    submit(this.showForm, async () => {
      const newShow: Show = {
        id: this.dataService.nextId(), // ⚠ hier: Wert des Signals abfragen
        title: this.newShowModel().title.trim()
      };

      this.dataService.addShow(newShow);

      // Formular + Signal komplett zurücksetzen
      this.showForm().reset();  // setzt touched/dirty zurück
      this.newShowModel.set({ id: this.dataService.nextId(), title: '' });
    });
  }
}
