import { Component, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { UiService } from '../../services/ui.service';

interface DocsFaq { q: string; a: string; }
interface DocsNavGroup { title: string; items: { page: string; label: string }[]; }

@Component({
  selector: 'app-docs',
  standalone: true,
  imports: [NgClass],
  templateUrl: './docs.component.html',
})
export class DocsComponent {
  activeSidebar = signal('overview');
  openFaq = signal(0);
  activeToc = signal('features');
  helpful = signal<'yes' | 'no' | null>(null);

  navGroups: DocsNavGroup[] = [
    { title: 'Get Started', items: [
      { page: 'overview', label: 'Overview' },
      { page: 'quickstart', label: 'Quickstart' },
      { page: 'how-to-choose', label: 'How to Choose Models' },
    ]},
    { title: 'Model Lab', items: [
      { page: 'modellab-overview', label: 'Overview' },
      { page: 'chat-models', label: 'Chat Models' },
      { page: 'image-models', label: 'Image Models' },
      { page: 'video-models', label: 'Video Models' },
      { page: 'usage-costs', label: 'Usage and Costs' },
    ]},
    { title: 'Routing', items: [
      { page: 'routing-overview', label: 'Overview' },
      { page: 'auto-routing', label: 'Auto Routing' },
      { page: 'provider-selection', label: 'Provider Selection' },
      { page: 'default-fallback', label: 'Default Fallback' },
      { page: 'history', label: 'History' },
    ]},
    { title: 'API Reference', items: [
      { page: 'api-chat', label: 'chat-completions' },
      { page: 'api-image', label: 'image-generations' },
      { page: 'api-video', label: 'video-generations' },
    ]},
  ];

  faqs: DocsFaq[] = [
    { q: 'Why Choose VisioNet AIBridge?', a: 'Access a wide range of AI models through a single API. Enjoy competitive pricing and dedicated technical support.' },
    { q: 'What models does VisioNet AIBridge support?', a: 'VisioNet AIBridge supports all major AI models including GPT-4o, Claude Opus, Gemini 2.5 Pro, LLaMA 3, Mistral, DeepSeek, and dozens more — all accessible through a single unified endpoint.' },
    { q: 'Where Can I View My Usage and Costs?', a: 'Your usage and costs are visible in the Usage Monitor dashboard. After receiving your credential ID, log in to the portal and navigate to the Usage & Costs section for real-time token consumption and billing breakdowns.' },
    { q: 'Are There Any Hidden Fees or Charges?', a: 'No. VisioNet AIBridge bills at direct provider token rates with no hidden markup, platform fees, or minimum monthly commitment. You only pay for what you use.' },
    { q: 'What API endpoints are available?', a: '' },
  ];

  constructor(public ui: UiService) {}

  selectSidebar(page: string) {
    this.activeSidebar.set(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.getElementById('docs-main')?.scrollTo({ top: 0 });
  }

  toggleFaq(i: number) {
    this.openFaq.set(this.openFaq() === i ? -1 : i);
  }

  scrollToc(sec: string) {
    document.getElementById('docs-sec-' + sec)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.activeToc.set(sec);
  }

  setHelpful(v: 'yes' | 'no') { this.helpful.set(v); }
}
