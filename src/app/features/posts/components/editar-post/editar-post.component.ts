import { Component, Input } from '@angular/core';
import { Post } from 'src/app/core/model/Post';

@Component({
    selector: 'app-editar-post',
    templateUrl: './editar-post.component.html',
    styleUrls: ['./editar-post.component.css'],
    standalone: false
})
export class EditarPostComponent {
  @Input()
  postSelecionado: Post | null = null;
}
