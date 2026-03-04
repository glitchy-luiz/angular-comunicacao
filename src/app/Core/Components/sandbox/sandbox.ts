import { Component, computed, EventEmitter, inject, OnInit, Output, Signal, signal, WritableSignal } from '@angular/core';
import { UntypedFormBuilder, Validators, ReactiveFormsModule, FormBuilder, FormGroup, FormControl } from '@angular/forms';
import { Test } from '../../Services/test';
import { Router } from '@angular/router';
import { Model, Tipo } from '../../Interfaces/model';

@Component({
  selector: 'app-sandbox',
  imports: [ReactiveFormsModule],
  templateUrl: './sandbox.html',
  styleUrl: './sandbox.scss',
})
export class Sandbox {
  private route = inject(Router)

  tipo:Tipo[] = [
    {
      id: 1,
      nome: 'Ações'
    },
    {
      id: 2,
      nome: 'Fiis'
    },
    {
      id: 3,
      nome: 'Fundo de investimento'
    },
    {
      id: 4,
      nome: 'Selic'
    },
    {
      id: 5,
      nome: 'Renda fixa'
    }
  ]
  model = new FormGroup({
    tipo: new FormControl(0, Validators.required),
    montante: new FormControl(0, Validators.required),
    investimento: new FormControl(0),
    dividendo: new FormControl(0),
    dividendosMensal: new FormControl(0),
    detalhes: new FormControl(''),
    titulo: new FormControl('')
  })

  get f (){
    return this.model.controls
  }

  constructor(private testService: Test){}

  paramForm(){
    let obj: Model = {
      id: 0,
      tipo: this.tipo[this.f.tipo.value! - 1],
      montante: this.f.montante.value!,
      investimento: this.f.investimento.value!,
      dividendo: this.f.dividendo.value!,
      dividendosMensal: this.f.dividendosMensal.value!,
      detalhes: this.f.detalhes.value,
      titulo: this.f.titulo.value!,
      compras: []
    }
    return obj
  }

  disableForm(){
    if (this.model.valid && this.model.controls['tipo'].value != 0){
      return false
    }
    return true
  }

  test(){
    let modelobj = this.paramForm()
    this.testService.sendData(modelobj)
  }

  navigate(){
    this.route.navigate(['/'])
  }
}
