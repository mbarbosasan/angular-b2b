import { Component, inject, OnInit } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { PostsService } from './core/services/posts.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    providers: [ConfirmationService],
    standalone: false
})
export class AppComponent implements OnInit {
  postsService = inject(PostsService);
  title = '';

  ngOnInit(): void {
  }
}
