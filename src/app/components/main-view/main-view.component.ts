import {Component, computed, resource, signal, Signal} from '@angular/core';
import {ShowListComponent} from '../show-list/show-list.component';
import {DataService} from '../../services/data-service';
import {Show} from '../../model/show';
import {ShowFormComponent} from '../show-form/show-form.component';
import {firstValueFrom} from 'rxjs';
import {APIService} from '../../services/apiservice';
import {HttpErrorResponse} from '@angular/common/http';
import {ShowDetailComponent} from '../show-detail/show-detail-component';

@Component({
  selector: 'app-main-view',
  standalone: true,
  imports: [
    ShowListComponent,
    ShowFormComponent,
    ShowDetailComponent
  ],
  templateUrl: './main-view.component.html',
  styleUrls: ['./main-view.component.css']
})

export class MainViewComponent {
  selectedTitle = signal<string | null>(null);

  detailResource = resource<Show, string>({
    params: () => this.selectedTitle() ?? '',
    loader: ({ params }) => params
      ? firstValueFrom(this.apiService.getShowDetails(params))
      : Promise.reject(new Error('NO_SELECTION'))
  });

  detailErrorMessage = computed(() => {
    const status = this.detailResource.status();
    const err = this.detailResource.error();
    const title = this.selectedTitle();

    if (status !== 'error') return null; // Kein Fehler, keine Meldung

    if (err?.message === 'NO_SELECTION') {
      return 'Keine Serie ausgewählt.';
    }

    if (err instanceof HttpErrorResponse) {
      // Statuscodes differenzieren
      if (err.status === 404) return `Die Serie "${title}" konnte nicht gefunden werden.`;
      return `Fehler beim Laden der Serie "${title}": ${err.message || 'Unbekannter Fehler'}`;
    }

    // Fallback, falls kein HttpErrorResponse vorliegt
    return `Die Serie "${title}" konnte nicht geladen werden.`;
  });


  constructor(public dataService: DataService, private apiService: APIService) {}

  onSelectedShow(show: Show): void {
    this.selectedTitle.set(show.title);
  }
}
