import { Injectable, signal } from '@angular/core';
import { Article } from '../models';

@Injectable({ providedIn: 'root' })
export class UiService {
  readonly signupOpen = signal(false);
  readonly signinOpen = signal(false);
  readonly successOpen = signal(false);
  readonly articleOpen = signal(false);
  readonly notifOpen = signal(false);
  readonly adminLoginOpen = signal(false);

  readonly selectedArticle = signal<Article | null>(null);

  readonly notifTitle = signal('Action');
  readonly notifMsg = signal('Processing your request…');

  private lockBody() { document.body.style.overflow = 'hidden'; }
  private unlockBody() { document.body.style.overflow = ''; }

  openSignup() { this.signupOpen.set(true); this.lockBody(); }
  closeSignup() { this.signupOpen.set(false); this.unlockBody(); }

  openSignin() { this.signinOpen.set(true); this.lockBody(); }
  closeSignin() { this.signinOpen.set(false); this.unlockBody(); }

  openSuccess() { this.successOpen.set(true); this.lockBody(); }
  closeSuccess() { this.successOpen.set(false); this.unlockBody(); }

  openArticle(article?: Article) {
    if (article) this.selectedArticle.set(article);
    this.articleOpen.set(true);
    this.lockBody();
  }
  closeArticle() { this.articleOpen.set(false); this.unlockBody(); }

  showNotification(title: string, msg: string) {
    this.notifTitle.set(title);
    this.notifMsg.set(msg);
    this.notifOpen.set(true);
    this.lockBody();
  }
  closeNotif() { this.notifOpen.set(false); this.unlockBody(); }

  openAdminLogin() { this.adminLoginOpen.set(true); this.lockBody(); }
  closeAdminLogin() { this.adminLoginOpen.set(false); this.unlockBody(); }

  handleEscape() {
    if (this.articleOpen()) this.closeArticle();
    if (this.signupOpen()) this.closeSignup();
    if (this.notifOpen()) this.closeNotif();
  }
}
