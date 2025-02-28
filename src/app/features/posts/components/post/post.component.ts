import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Post } from 'src/app/core/model/Post';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent {

  @Input()
  post: Post | null = null;
  @Output()
  onDeletarPost: EventEmitter<number> = new EventEmitter();

  deletarPost(post: Post) {
    this.onDeletarPost.emit(post.id);
  }
}
