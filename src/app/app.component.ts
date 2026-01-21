import { Component, inject, OnInit } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { PostsService } from './core/services/posts.service';
import { Bind } from 'primeng/bind';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    providers: [ConfirmationService],
    imports: [Bind, ConfirmDialog, RouterOutlet]
})
export class AppComponent implements OnInit {
  postsService = inject(PostsService);
  title = '';

  ngOnInit(): void {
  }
}
