import { Component, inject } from '@angular/core';
import { BehaviorSubject, map, Observable, switchMap } from 'rxjs';
import { Post } from 'src/app/core/model/Post';
import { PostsService } from 'src/app/core/services/posts.service';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.css']
})
export class PostsComponent {
  postsService = inject(PostsService);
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
    console.log($event);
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
