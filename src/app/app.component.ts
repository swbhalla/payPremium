import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, NgZone, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'Insurance Premium Payment';

  payment = {
    policyNumber: '',
    fullName: '',
    email: '',
    mobile: '',
    dueDate: '',
    amount: null as number | null,
    paymentMethod: 'card' as 'card' | 'netbanking' | 'upi'
  };

  isSubmitting = false;
  paymentStatus: 'idle' | 'success' | 'error' = 'idle';
  errorMessage: string | null = null;

  private premiumDetailsListener = (event: Event) => {
    const customEvent = event as CustomEvent;
    const details = customEvent.detail || {};

      this.payment.policyNumber = details.policyNumber || '';
      this.payment.fullName = details.holderName || '';
      this.payment.dueDate = details.dueDate || '';
      this.payment.amount = details.premiumAmount ?? null;
  };

  constructor(private ngZone: NgZone) {}

  ngOnInit(): void {
    // Listen for premium details dispatched by the shell / other MFE
    window.addEventListener('dispatchPremiumDetails', this.premiumDetailsListener);

    // Signal to the shell / other MFE that this app is ready
    window.dispatchEvent(new CustomEvent('payPremiumAppReady'));
  }

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      Object.values(form.controls).forEach(control => control.markAsTouched());
      return;
    }

    this.isSubmitting = true;
    this.paymentStatus = 'idle';
    this.errorMessage = null;

    // Simulated payment processing; replace with real API in shell.
    setTimeout(() => {
      this.isSubmitting = false;
      this.paymentStatus = 'success';

      this.payment.amount = null;
      this.payment.paymentMethod = 'card';
      form.form.markAsPristine();
      form.form.markAsUntouched();
    }, 800);
  }
}
