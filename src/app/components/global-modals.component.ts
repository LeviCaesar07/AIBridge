import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { UiService } from '../services/ui.service';
import { AdminService } from '../services/admin.service';
import { API_BASE } from '../api.config';

@Component({
  selector: 'app-global-modals',
  standalone: true,
  template: `
@if (ui.articleOpen()) {
<div id="article-modal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
  <div class="modal-fade absolute inset-0 bg-black/65 backdrop-blur-sm" (click)="ui.closeArticle()"></div>
  <div class="modal-slide relative bg-white rounded-3xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
    <div class="relative h-60 sm:h-72 overflow-hidden shrink-0">
      <img [src]="ui.selectedArticle()?.img || 'assets/img-6.png'" alt="Article cover" class="w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40"></div>
      <button (click)="ui.closeArticle()" class="absolute top-4 right-4 w-9 h-9 bg-black/50 hover:bg-black/70 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-colors" style="line-height:0;">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 1L13 13M13 1L1 13" stroke="white" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </div>
    <div class="p-6 sm:p-8 overflow-y-auto flex-1">
      <h2 class="text-xl sm:text-2xl font-bold text-slate-900 mb-1.5">{{ ui.selectedArticle()?.title }}</h2>
      <div class="flex items-center gap-1.5 mb-6">
        <span class="w-2 h-2 rounded-full bg-orange-400 inline-block"></span>
        <span class="text-orange-500 text-xs font-semibold">{{ ui.selectedArticle()?.date }}</span>
        @if (ui.selectedArticle()?.author) {
          <span class="text-slate-300 text-xs">•</span>
          <span class="text-slate-400 text-xs">{{ ui.selectedArticle()?.author }}</span>
        }
      </div>
      <div class="prose prose-sm text-slate-600 leading-relaxed space-y-4 text-sm">
        @for (p of articleParagraphs(); track $index) {
          <p>{{ p }}</p>
        }
      </div>
      <div class="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3">
        <button (click)="ui.closeArticle()" class="text-slate-400 text-sm hover:text-orange-500 transition-colors font-medium">← Back to Blog</button>
        <div class="flex gap-3">
          <button (click)="ui.showNotification('Link copied!','Article URL copied to your clipboard.')" class="btn-outline-light text-xs font-semibold px-4 py-2 rounded-full">Share</button>
          <button (click)="ui.showNotification('Opening API Console…','Start building with the VisioNet AIBridge multi-modal API.')" class="btn-orange text-white text-xs font-semibold px-4 py-2 rounded-full">Try the API</button>
        </div>
      </div>
    </div>
  </div>
</div>
}

@if (ui.signupOpen()) {
<div id="signup-modal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
  <div class="modal-fade absolute inset-0 bg-black/60 backdrop-blur-sm" (click)="ui.closeSignup()"></div>
  <div class="modal-slide relative bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden max-h-[95vh] flex flex-col">
    <div class="h-1.5 w-full bg-gradient-to-r from-orange-400 to-amber-400 shrink-0"></div>
    <div class="overflow-y-auto flex-1 px-8 pt-7 pb-8">
      <button (click)="ui.closeSignup()" class="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors z-10">
        <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
      <div class="mb-7">
        <h2 class="text-2xl font-bold text-slate-900 mb-2">Create your account</h2>
        <p class="text-slate-500 text-sm leading-relaxed">
          Join thousands of developers and enterprises already using VisioNet AIBridge.<br/>
          One gateway, every AI model — get your credential ID within 24 hours.
        </p>
      </div>
      <form (ngSubmit)="submitSignup()" class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="text-xs font-semibold text-slate-700 block mb-1.5">First Name <span class="text-orange-400">*</span></label>
            <input [(ngModel)]="signupForm.firstName" name="suFirst" type="text" placeholder="e.g. John" required class="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all placeholder-slate-300" />
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-700 block mb-1.5">Last Name <span class="text-orange-400">*</span></label>
            <input [(ngModel)]="signupForm.lastName" name="suLast" type="text" placeholder="e.g. Doe" required class="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all placeholder-slate-300" />
          </div>
        </div>
        <div>
          <label class="text-xs font-semibold text-slate-700 block mb-1.5">Email Address <span class="text-orange-400">*</span></label>
          <div class="relative">
            <div class="absolute left-3.5 top-1/2 -translate-y-1/2">
              <svg class="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <input [(ngModel)]="signupForm.email" name="suEmail" type="email" placeholder="email@company.com" required class="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all placeholder-slate-300" />
          </div>
          <p class="text-[11px] text-slate-400 mt-1">Your Credential ID and password will be sent to this email address.</p>
        </div>
        <div>
          <label class="text-xs font-semibold text-slate-700 block mb-1.5">Phone Number <span class="text-orange-400">*</span></label>
          <div class="flex gap-2">
            <div class="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 shrink-0 text-sm text-slate-600 font-medium"><span>🇮🇩</span> +62</div>
            <input [(ngModel)]="signupForm.phone" name="suPhone" type="tel" placeholder="812 3456 7890" required class="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all placeholder-slate-300" />
          </div>
        </div>
        <div>
          <label class="text-xs font-semibold text-slate-700 block mb-1.5">KTP / NPWP Number <span class="text-orange-400">*</span></label>
          <input [(ngModel)]="signupForm.ktpNpwp" name="suKtp" type="text" placeholder="16-digit National ID or 15-digit Tax ID" required maxlength="16" (input)="digitsOnly($event)" class="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all placeholder-slate-300" />
          <p class="text-[11px] text-slate-400 mt-1">Required for identity verification and regulatory compliance.</p>
        </div>
        <div class="flex items-start gap-2.5 pt-1">
          <input type="checkbox" id="su-terms" required class="su-terms-check" style="margin-top:2px;width:16px;height:16px;flex-shrink:0;cursor:pointer;appearance:none;-webkit-appearance:none;border:2px solid #f97316;border-radius:4px;background:#fff;position:relative;transition:background .15s;" />
          <label for="su-terms" class="text-xs text-slate-500 leading-relaxed cursor-pointer">
            I agree to VisioNet AIBridge's <a href="javascript:void(0)" class="text-orange-500 font-semibold hover:underline">Terms &amp; Conditions</a>
            and <a href="javascript:void(0)" class="text-orange-500 font-semibold hover:underline">Privacy Policy</a>.
          </label>
        </div>
        <button type="submit" [disabled]="processing()" class="btn-orange text-white font-semibold text-sm w-full py-3 rounded-xl mt-2 flex items-center justify-center gap-2">
          <span>{{ processing() ? 'Processing...' : 'Create Account' }}</span>
          @if (!processing()) {
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          } @else {
            <svg class="w-4 h-4 spin" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
          }
        </button>
      </form>
      <p class="text-center text-xs text-slate-400 mt-5">
        Already have an account?
        <button (click)="ui.closeSignup(); ui.openSignin()" class="text-orange-500 font-semibold hover:text-orange-600 ml-1">Sign in here</button>
      </p>
    </div>
  </div>
</div>
}

@if (ui.signinOpen()) {
<div id="signin-modal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
  <div class="modal-fade absolute inset-0 bg-black/60 backdrop-blur-sm" (click)="ui.closeSignin()"></div>
  <div class="modal-slide relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
    <div class="h-1.5 w-full bg-gradient-to-r from-orange-400 to-amber-400"></div>
    <div class="px-8 pt-7 pb-8">
      <button (click)="ui.closeSignin()" class="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors">
        <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
      <div class="mb-7">
        <h2 class="text-2xl font-bold text-slate-900 mb-2">Selamat datang kembali</h2>
        <p class="text-slate-500 text-sm leading-relaxed">Masuk ke akun VisioNet AIBridge Anda dan lanjutkan perjalanan AI Anda.</p>
      </div>
      <form (ngSubmit)="ui.closeSignin()" class="space-y-4">
        <div>
          <label class="text-xs font-semibold text-slate-700 block mb-1.5">Email Address <span class="text-orange-400">*</span></label>
          <div class="relative">
            <div class="absolute left-3.5 top-1/2 -translate-y-1/2">
              <svg class="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <input type="email" placeholder="email@perusahaan.com" required class="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all placeholder-slate-300" />
          </div>
        </div>
        <div>
          <div class="flex items-center justify-between mb-1.5">
            <label class="text-xs font-semibold text-slate-700">Password <span class="text-orange-400">*</span></label>
            <a href="javascript:void(0)" class="text-xs text-orange-500 hover:underline font-medium">Lupa password?</a>
          </div>
          <div class="relative">
            <div class="absolute left-3.5 top-1/2 -translate-y-1/2">
              <svg class="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
            </div>
            <input type="password" placeholder="Masukkan password Anda" required class="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all placeholder-slate-300" />
          </div>
        </div>
        <button type="submit" class="btn-orange text-white font-semibold text-sm w-full py-3 rounded-xl mt-1">Masuk Sekarang</button>
      </form>
      <p class="text-center text-xs text-slate-400 mt-5">
        Belum punya akun?
        <button (click)="ui.closeSignin(); ui.openSignup()" class="text-orange-500 font-semibold hover:text-orange-600 ml-1">Daftar di sini</button>
      </p>
    </div>
  </div>
</div>
}

@if (ui.successOpen()) {
<div id="signup-success-modal" class="fixed inset-0 z-[200] flex items-center justify-center p-4">
  <div class="modal-fade absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
  <div class="modal-slide relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden text-center">
    <div class="h-1.5 w-full bg-gradient-to-r from-green-400 to-emerald-400"></div>
    <div class="px-8 pt-8 pb-9">
      <div class="w-20 h-20 mx-auto mb-5 rounded-full flex items-center justify-center" style="background:linear-gradient(135deg,#d1fae5,#a7f3d0);">
        <svg class="w-10 h-10 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
      </div>
      <h2 class="text-2xl font-bold text-slate-900 mb-3">Registration Successful! 🎉</h2>
      <p class="text-slate-600 text-sm leading-relaxed mb-5">
        Thank you for registering with <span class="font-semibold text-orange-500">VisioNet AIBridge</span>.<br/><br/>
        Our team is processing your <strong>Credential ID</strong>. Verification typically takes
        <strong>less than 24 hours</strong>, and may be faster depending on the completeness of your data.
      </p>
      <div class="bg-orange-50 border border-orange-100 rounded-2xl px-5 py-4 mb-6 text-left">
        <div class="flex items-start gap-3">
          <div class="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0 mt-0.5">
            <svg class="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </div>
          <div>
            <p class="text-sm font-semibold text-slate-800 mb-0.5">Check your email</p>
            <p class="text-xs text-slate-500 leading-relaxed">Your Credential ID and account password will be sent to your registered <strong>email address</strong>. Please also check your <em>spam / junk</em> folder.</p>
          </div>
        </div>
      </div>
      <button (click)="ui.closeSuccess()" class="btn-orange text-white font-semibold text-sm px-8 py-3 rounded-xl">Got it, Close</button>
      <p class="text-xs text-slate-400 mt-4">Have questions? Contact us at <a href="mailto:support@visionet.ai" class="text-orange-500 hover:underline font-medium">support&#64;visionet.ai</a></p>
    </div>
  </div>
</div>
}

@if (ui.notifOpen()) {
<div id="notif-modal" class="fixed inset-0 z-[200] flex items-center justify-center p-4">
  <div class="modal-fade absolute inset-0 bg-black/40 backdrop-blur-sm" (click)="ui.closeNotif()"></div>
  <div class="modal-slide relative bg-white rounded-2xl w-full max-w-sm shadow-2xl p-7 text-center">
    <div class="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
      <svg class="w-7 h-7 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
    </div>
    <h3 class="text-slate-900 font-bold text-base mb-2">{{ ui.notifTitle() }}</h3>
    <p class="text-slate-500 text-sm leading-relaxed mb-6">{{ ui.notifMsg() }}</p>
    <button (click)="ui.closeNotif()" class="btn-orange text-white text-sm font-semibold px-8 py-2.5 rounded-full">Got it</button>
  </div>
</div>
}

@if (ui.adminLoginOpen()) {
<div id="admin-login-modal" class="fixed inset-0 z-[200] flex items-center justify-center p-4">
  <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" (click)="ui.closeAdminLogin()"></div>
  <div class="relative bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden">
    <div class="h-1.5 w-full bg-gradient-to-r from-orange-400 to-amber-400"></div>
    <button (click)="ui.closeAdminLogin()" class="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors z-10">
      <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
    </button>
    <div class="px-8 py-7">
      <h2 class="text-xl font-bold text-slate-900 mb-1">Admin Login</h2>
      <p class="text-slate-500 text-sm mb-6">Access the Content Management System</p>
      <form (ngSubmit)="submitAdminLogin()" class="space-y-4">
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Username</label>
          <input [(ngModel)]="adminUser" name="adminUser" type="text" placeholder="admin" autocomplete="off" class="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"/>
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Password</label>
          <input [(ngModel)]="adminPass" name="adminPass" type="password" placeholder="••••••••" class="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all"/>
        </div>
        @if (adminError()) {
          <p class="text-xs text-red-500 font-medium">Incorrect username or password.</p>
        }
        <button type="submit" class="w-full btn-orange text-white text-sm font-semibold py-2.5 rounded-xl">Sign In to CMS</button>
      </form>
    </div>
  </div>
</div>
}
  `,
  imports: [FormsModule],
})
export class GlobalModalsComponent {
  private http = inject(HttpClient);

  readonly processing = signal(false);
  readonly adminError = signal(false);
  adminUser = '';
  adminPass = '';

  signupForm = this.emptySignup();

  constructor(public ui: UiService, private admin: AdminService, private router: Router) {}

  readonly articleParagraphs = computed(() => {
    const content = this.ui.selectedArticle()?.content ?? '';
    return content.split(/\n{2,}|\n/).map(p => p.trim()).filter(Boolean);
  });

  private emptySignup() {
    return { firstName: '', lastName: '', email: '', phone: '', ktpNpwp: '' };
  }

  digitsOnly(e: Event) {
    const el = e.target as HTMLInputElement;
    el.value = el.value.replace(/[^0-9]/g, '');
    this.signupForm.ktpNpwp = el.value;
  }

  submitSignup() {
    if (this.processing()) return;
    this.processing.set(true);
    this.http.post(`${API_BASE}/registrations`, {
      firstName: this.signupForm.firstName.trim(),
      lastName: this.signupForm.lastName.trim(),
      email: this.signupForm.email.trim(),
      phone: this.signupForm.phone.trim(),
      ktpNpwp: this.signupForm.ktpNpwp.trim(),
    }).subscribe({
      next: () => {
        this.processing.set(false);
        this.signupForm = this.emptySignup();
        this.ui.closeSignup();
        this.ui.openSuccess();
      },
      error: () => {
        this.processing.set(false);
        this.ui.closeSignup();
        this.ui.showNotification('Registration failed', 'We could not submit your registration. Please check your details and try again.');
      },
    });
  }

  submitAdminLogin() {
    this.admin.login(this.adminUser.trim(), this.adminPass).subscribe((ok) => {
      if (ok) {
        this.adminError.set(false);
        this.adminUser = '';
        this.adminPass = '';
        this.ui.closeAdminLogin();
        this.router.navigateByUrl('/admin');
      } else {
        this.adminError.set(true);
      }
    });
  }
}
