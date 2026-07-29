import { AfterViewChecked, Component, ElementRef, OnInit, inject, signal, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ChatMessage, ChatRoom } from '../../models';
import { API_BASE } from '../../api.config';

interface SendResult {
  roomId: number;
  title: string;
  userMessage: ChatMessage;
  reply: ChatMessage;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './chat.component.html',
})
export class ChatComponent implements OnInit, AfterViewChecked {
  @ViewChild('messagesEl') messagesEl?: ElementRef<HTMLDivElement>;

  private http = inject(HttpClient);

  rooms = signal<ChatRoom[]>([]);
  roomSearch = signal('');
  inConversation = signal(false);
  messages = signal<ChatMessage[]>([]);
  emptyInput = '';
  convInput = '';
  modelChipVisible = signal(true);

  private currentRoomId = signal<number | null>(null);
  private scrollPending = false;

  private readonly FALLBACK =
    'Sorry — the AIBridge chat service is unreachable right now. Please make sure the API is running and try again.';

  ngOnInit() {
    this.loadRooms();
  }

  ngAfterViewChecked() {
    if (this.scrollPending && this.messagesEl) {
      this.messagesEl.nativeElement.scrollTop = this.messagesEl.nativeElement.scrollHeight;
      this.scrollPending = false;
    }
  }

  private loadRooms() {
    this.http.get<ChatRoom[]>(`${API_BASE}/chat/rooms`).subscribe({
      next: (r) => this.rooms.set(r),
    });
  }

  filteredRooms(): ChatRoom[] {
    const q = this.roomSearch().toLowerCase();
    return this.rooms().filter(r => r.title.toLowerCase().includes(q));
  }

  roomCountLabel(): string {
    const n = this.filteredRooms().length;
    return n + ' room' + (n !== 1 ? 's' : '');
  }

  usePrompt(prompt: string) {
    this.emptyInput = prompt;
  }

  startCategory(cat: string) {
    const prompts: Record<string, string> = {
      flagship: 'Tell me about the best flagship AI models available today.',
      roleplay: 'Which AI models are best suited for creative roleplay and storytelling?',
      coding: 'What are the top AI models for programming and code generation?',
      reasoning: 'Which AI models excel at complex reasoning and problem-solving?',
    };
    this.usePrompt(prompts[cat] || '');
  }

  sendEmpty() {
    const msg = this.emptyInput.trim();
    if (!msg) return;
    this.emptyInput = '';
    this.inConversation.set(true);
    this.messages.set([]);
    this.currentRoomId.set(null);
    this.addMessage('user', msg);
    this.addTyping();
    this.send(msg);
  }

  sendConv() {
    const msg = this.convInput.trim();
    if (!msg) return;
    this.convInput = '';
    this.addMessage('user', msg);
    this.addTyping();
    this.send(msg);
  }

  private send(msg: string) {
    this.http.post<SendResult>(`${API_BASE}/chat/send`, {
      roomId: this.currentRoomId(),
      message: msg,
    }).subscribe({
      next: (r) => {
        this.currentRoomId.set(r.roomId);
        this.replaceTyping(r.reply.content);
        this.loadRooms();
      },
      error: () => this.replaceTyping(this.FALLBACK),
    });
  }

  private addMessage(role: 'user' | 'assistant', content: string) {
    this.messages.update(list => [...list, { role, content }]);
    this.scrollPending = true;
  }

  private addTyping() {
    this.messages.update(list => [...list, { role: 'assistant', content: '', typing: true }]);
    this.scrollPending = true;
  }

  private replaceTyping(content: string) {
    this.messages.update(list => {
      const copy = [...list];
      for (let i = copy.length - 1; i >= 0; i--) {
        if (copy[i].role === 'assistant' && copy[i].typing) {
          copy[i] = { role: 'assistant', content };
          return copy;
        }
      }
      copy.push({ role: 'assistant', content });
      return copy;
    });
    this.scrollPending = true;
  }

  openRoom(room: ChatRoom) {
    this.currentRoomId.set(room.id);
    this.inConversation.set(true);
    this.http.get<ChatMessage[]>(`${API_BASE}/chat/rooms/${room.id}/messages`).subscribe({
      next: (m) => { this.messages.set(m); this.scrollPending = true; },
    });
  }

  newConversation() {
    this.inConversation.set(false);
    this.messages.set([]);
    this.currentRoomId.set(null);
    this.emptyInput = '';
  }

  closeModelChip() { this.modelChipVisible.set(false); }
}
