import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputComponent, ButtonComponent } from '@vn-core-ui-components/ui';

@Component({
  selector: 'app-contentbox',
  standalone: true,
  imports: [CommonModule, InputComponent, ButtonComponent],
  templateUrl: './contentbox.html',
  styleUrl: './contentbox.css',
})
export class Contentbox {
  // Signals
  cardNumber = signal('');
  errorMessage = signal('');
  statementData = signal<string[]>([]);

  // Computed
  showStatements = computed(() => this.statementData().length > 0);

  // Mock Data
  mockData: Record<string, string[]> = {
    '374405679097005': [
      'October 2029',
      'September 2029',
      'August 2029',
      'July 2029',
      'June 2029',
      'May 2029',
      'April 2029',
      'March 2029',
      'February 2029',
      'January 2029',
      'December 2028',
      'November 2028',
    ],

    '4556123412345678': ['January 2029', 'December 2028', 'November 2028'],

    '6011000990139424': [
      'March 2030',
      'February 2030',
      'January 2030',
      'December 2029',
    ],

    '5105105105105100': ['August 2029', 'July 2029'],

    '3530111333300000': ['June 2029'],

    '4012888888881881': [],

    '4111111111111111': [
      'April 2030',
      'March 2030',
      'February 2030',
      'January 2030',
      'December 2029',
      'November 2029',
      'October 2029',
      'September 2029',
    ],
  };

  onCardInput(event: Event): void {
    const inputElement = event.target as HTMLInputElement;

    let value = inputElement.value;

    // Check invalid characters
    if (/[^0-9\s]/.test(value)) {
      this.errorMessage.set('Card number should contain only numeric digits');
    } else {
      this.errorMessage.set('');
    }

    // Remove spaces only
    value = value.replace(/\s/g, '');

    // Restrict max length
    value = value.slice(0, 19);

    // Update input field
    inputElement.value = value;

    // Update signal
    this.cardNumber.set(value);
  }

  onSubmit(): void {
    // Reset state
    this.errorMessage.set('');
    this.statementData.set([]);

    const card = this.cardNumber();

    // Required validation
    if (!card) {
      this.errorMessage.set('Please enter a card number');
      return;
    }

    // Length validation
    if (card.length < 13 || card.length > 19) {
      this.errorMessage.set('Card number must be between 13 and 19 digits');
      return;
    }

    // Luhn validation
    if (!this.isValidCard(card)) {
      this.errorMessage.set('Invalid card number');
      return;
    }

    // Fetch statements
    const data = this.mockData[card];

    // Card not found
    if (!data) {
      this.errorMessage.set('Card number not found');
      return;
    }

    // No statements
    if (data.length === 0) {
      this.errorMessage.set('No statements available');
      return;
    }

    // Success
    this.statementData.set(data);
  }

  // Luhn Algorithm
  private isValidCard(card: string): boolean {
    let sum = 0;
    let shouldDouble = false;

    for (let i = card.length - 1; i >= 0; i--) {
      let digit = Number(card[i]);

      if (shouldDouble) {
        digit *= 2;

        if (digit > 9) {
          digit -= 9;
        }
      }

      sum += digit;
      shouldDouble = !shouldDouble;
    }

    return sum % 10 === 0;
  }
}
