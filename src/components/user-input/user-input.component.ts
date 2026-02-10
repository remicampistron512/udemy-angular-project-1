import {Component, EventEmitter, Output} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {InvestmentCalculatorService} from "../../services/investment-calculator.service";
import type {InvestmentInput} from "../../app/investment-input.model";

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  @Output() calculate = new EventEmitter<InvestmentInput>();
  enteredExpectedReturn= '0';
  enteredAnnualInvestment= '0';
  enteredInitialInvestment = '0';
  enteredDuration = '0';

  constructor(private investmentCalculator: InvestmentCalculatorService) {}



  protected onSubmit(){
    this.calculate.emit({
      initialInvestment: +this.enteredInitialInvestment,
      duration: +this.enteredDuration,
      expectedReturn: +this.enteredExpectedReturn,
      annualInvestment: +this.enteredAnnualInvestment
    })
  }
}
