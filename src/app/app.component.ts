import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { Bind } from 'primeng/bind';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { PostsService } from './core/services/posts.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    providers: [ConfirmationService],
    imports: [Bind, ConfirmDialogModule, RouterOutlet]
})
export class AppComponent implements OnInit {
  postsService = inject(PostsService);
  title = '';

  ngOnInit(): void {
  }
}
