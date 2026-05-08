import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
  //atributos
  resultado = 0;
  n1=0;
  n2=0;
  //metodos
  sumar(){
    this.resultado=this.n1+this.n2;
  }
  resta (){
    this.resultado=this.n1-this.n2;
  }
  multiplicacion (){
    this.resultado=this.n1*this.n2;
  }
  dividir (){
    this.resultado=this.n1/this.n2;
    // evitar la division by zero - mandar mensaje apropiado
  }
}
