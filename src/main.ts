import { Component, provideZonelessChangeDetection } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'wedding-root',
  template: `
    <main>
      <section>
        <svg viewBox="0 0 120 60" aria-hidden="true">
          <path d="M60 52Q39 32 60 4Q81 32 60 52ZM60 52Q32 48 32 16Q58 24 60 52Q88 48 88 16Q62 24 60 52ZM60 52Q30 58 16 31Q35 30 60 52Q90 58 104 31Q85 30 60 52Z"/>
        </svg>
        <p>We’re getting married</p>
        <h1>{{ bride }} <em>&amp;</em> {{ groom }}</h1>
        <div aria-hidden="true">✦</div>
        <small>Wedding details coming soon</small>
      </section>
    </main>`
})
class Invitation {
  readonly bride = 'Ashwini';
  readonly groom = 'Ashansh';
}

bootstrapApplication(Invitation, { providers: [provideZonelessChangeDetection()] })
  .catch(console.error);
