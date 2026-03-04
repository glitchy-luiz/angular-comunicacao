import { Component, inject, input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Model } from '../../Interfaces/model';
import { DatePipe } from '@angular/common';
import { ICompra } from '../../Interfaces/compra';
import { Test } from '../../Services/test';

@Component({
  selector: 'app-modelo',
  imports: [DatePipe],
  templateUrl: './modelo.html',
  styleUrl: './modelo.scss',
})
export class Modelo{
  router = inject(Router)

  constructor(private testService: Test){}

  Model = input.required<Model>()
  showDetails: boolean = false

  comprar(){
    this.router.navigate(['compra', this.Model().id])
  }

  verDetalhe(){
    this.showDetails = !this.showDetails
  }

  deletarCompra(modelo: Model, compra: ICompra){
    this.testService.delCompra(modelo, compra)
  }
}
