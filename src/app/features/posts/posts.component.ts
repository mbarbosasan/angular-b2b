import { Component, inject } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { BehaviorSubject, Observable, map, switchMap } from 'rxjs';
import { Post } from 'src/app/core/model/Post';
import { PostsService } from 'src/app/core/services/posts.service';
import { PostComponent } from './components/post/post.component';
import { AsyncPipe } from '@angular/common';

@Component({
    selector: 'app-posts',
    templateUrl: './posts.component.html',
    styleUrls: ['./posts.component.css'],
    imports: [PostComponent, AsyncPipe]
})
export class PostsComponent {
  postsService = inject(PostsService);
  confirmationService = inject(ConfirmationService)
  atualizarLista$ = new BehaviorSubject<number | null>(null);
  posts$: Observable<Array<Post>> = this.atualizarLista$.pipe(
    switchMap((postId) => {
      return this.postsService.buscarPosts().pipe(
        map((posts) => !postId ? posts : posts.filter((post) => post.id !== postId)),
      )
    },
  ),
  ) 


  deletarPost($event: number) {
    this.postsService.deletarPost($event).subscribe({
      next: () => {
        this.atualizarLista$.next($event)
      },
      error: (error) => {
        console.log(error)
      }
    })
  }
}
