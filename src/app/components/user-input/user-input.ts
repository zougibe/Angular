import { Component, EventEmitter, Output, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-input',
  imports: [FormsModule],
  templateUrl: './user-input.html',
  styleUrl: './user-input.css'
})
export class UserInput {
  @Output() calculate = new EventEmitter<{ initialInvestment: number, duration: number, expectedReturn: number, annualInvestment: number }>()
  enteredInitialInvestment = signal('0');
  enteredAnnualInvestment = signal('0');
  enteredExpectedReturn = signal('5');
  enteredDuration = signal('10');

  onSubmit() {
    this.calculate.emit({ initialInvestment: +this.enteredInitialInvestment(), annualInvestment: +this.enteredAnnualInvestment(), expectedReturn: +this.enteredExpectedReturn(), duration: +this.enteredDuration() })
    this.enteredInitialInvestment.set("0")
    this.enteredAnnualInvestment.set("0")

  }
}
