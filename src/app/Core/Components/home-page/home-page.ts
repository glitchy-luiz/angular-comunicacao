import { Component, inject, Input, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Test } from '../../Services/test';
import { Model } from '../../Interfaces/model';
import { Modelo } from "../modelo/modelo";

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [Modelo],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage implements OnInit, OnDestroy {
  private router = inject(Router)
  model: Model[] = [];
  // dummy: Model = {
  //   id: 0,
  //   tipo: {id: 0, nome: 'test'},
  //   montante: 1,
  //   investimento: 1,
  //   dividendo: 1,
  //   dividendosMensal: 1,
  //   detalhes: 'test',
  //   titulo: 'test',
  //   compras: []
  // }
  listAcoes: Model[] = []
  listFiis: Model[] = []
  listFundo: Model[] = []
  listSelic: Model[] = []
  listFixa: Model[] = []
  totalPrice: number = 0

  constructor(
    private testService:Test,
  ){}

  ngOnInit(): void {
    this.testService.data$.subscribe((modelList)=>{
      if(modelList){
        this.model = modelList
      }
    })
    this.listAcoes = this.model.filter((modelo) => modelo.tipo.id == 1)
    this.listFiis = this.model.filter((modelo) => modelo.tipo.id == 2)
    this.listFundo = this.model.filter((modelo) => modelo.tipo.id == 3)
    this.listSelic = this.model.filter((modelo) => modelo.tipo.id == 4)
    this.listFixa = this.model.filter((modelo) => modelo.tipo.id == 5)

    this.testService.t().subscribe({
      next: (res) => {
        console.log(res)
      },
      error: (err) => {
        console.log('erro: ' + err)
      }
    })

    for (let index = 0; index < this.model.length; index++) {
      this.totalPrice += this.model[index].montante
    }
  }

  ngOnDestroy(): void {
    // this.testService.data$.
  }

  navigate(){
    this.router.navigate(['/test'])
  }
}