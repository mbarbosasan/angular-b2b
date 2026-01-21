import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { Post } from '../model/Post';

@Injectable({
  providedIn: 'root'
})
export class PostsService {
  httpClient = inject(HttpClient);
  title = 'teste';


  buscarPosts() {
    return this.httpClient.get<Post[]>(`${environment.URL_API}/posts`)
  }

  deletarPost(id: number) {
    return this.httpClient.delete<void>(`${environment.URL_API}/posts/${id}`)
  }

  buscarComentarios(postId: number) {
    return this.httpClient.get<Comment[]>(`${environment.URL_API}/posts/${postId}/comments`)
  }
}
