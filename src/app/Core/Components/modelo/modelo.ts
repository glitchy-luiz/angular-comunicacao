import { Component, inject, input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-modelo',
  imports: [],
  templateUrl: './modelo.html',
  styleUrl: './modelo.scss',
})
export class Modelo{
  router = inject(Router)

  id = input.required()
  Titulo = input.required()
  Total = input.required()

  comprar(){
    this.router.navigate(['compra/', this.id])
  }

}
