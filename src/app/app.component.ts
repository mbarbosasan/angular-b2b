import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from './core/services/posts.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  postsService = inject(PostsService);
  title = '';

  ngOnInit(): void {
  }
}
