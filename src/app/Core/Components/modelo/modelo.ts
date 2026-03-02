import { Component, inject, input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Model } from '../../Interfaces/model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-modelo',
  imports: [DatePipe],
  templateUrl: './modelo.html',
  styleUrl: './modelo.scss',
})
export class Modelo{
  router = inject(Router)

  id = input.required<number>()
  Model = input.required<Model>()
  showDetails: boolean = false

  comprar(){
    this.router.navigate(['compra', this.id()])
  }

  verDetalhe(){
    this.showDetails = !this.showDetails
  }

}
