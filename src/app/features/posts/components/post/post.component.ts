import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { ConfirmationService } from 'primeng/api';
import { Bind } from 'primeng/bind';
import { ButtonDirective } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { Post } from 'src/app/core/model/Post';
import { PostsService } from 'src/app/core/services/posts.service';
import { EditarPostComponent } from '../editar-post/editar-post.component';

@Component({
    selector: 'app-post',
    templateUrl: './post.component.html',
    styleUrls: ['./post.component.css'],
    imports: [Bind, ButtonDirective, Dialog, EditarPostComponent, NgTemplateOutlet, DatePipe]
})
export class PostComponent {
  postsService = inject(PostsService);
  confirmationService = inject(ConfirmationService)
  @Input()
  post: Post | null = null;
  @Output()
  onDeletarPost: EventEmitter<number> = new EventEmitter();
  isEdicao = false;
  postSelecionado: Post | null = null;

  toggleEdicao(post: Post) {
    this.postSelecionado = post;
    this.isEdicao = true;
  }

  confirmDeletarPost(post: Post) {
    this.confirmationService.confirm({
      message: 'Você tem certeza que quer deletar este post?',
      header: 'Confirmação de exclusão',
      acceptLabel: 'Sim, eu quero',
      rejectLabel: 'Não, eu não quero',
      acceptButtonStyleClass: 'p-button-success',
      accept: () => {
        this.deletarPost(post)
      },
      reject: () => {
        console.log('rejecrt');
      }
    })
  }


  deletarPost(post: Post) {
    this.onDeletarPost.emit(post.id);
  }
}
