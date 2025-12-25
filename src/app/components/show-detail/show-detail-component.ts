import {Component, input, ResourceRef} from '@angular/core';
import {Show} from '../../model/show';

@Component({
  selector: 'app-show-detail',
  imports: [],
  templateUrl: './show-detail-component.html',
  styleUrl: './show-detail-component.css',
})
export class ShowDetailComponent {
  detailResource = input<ResourceRef<Show>>();
}
