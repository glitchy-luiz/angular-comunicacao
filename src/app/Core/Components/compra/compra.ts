import { Component, inject, input, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ICompra } from '../../Interfaces/compra';
import { Test } from '../../Services/test';

@Component({
  selector: 'app-compra',
  imports: [ReactiveFormsModule],
  templateUrl: './compra.html',
  styleUrl: './compra.scss',
})
export class Compra implements OnInit {
  private route = inject(Router)
  private activeRoute = inject(ActivatedRoute)
  modelId: string | null = null;

  compraForm = new FormGroup({
    preco: new FormControl(0, Validators.required),
    quantidade: new FormControl(0, Validators.required),
  })

  get f (){
    return this.compraForm.controls
  }

  constructor(private testService: Test){}

  ngOnInit(): void {
    this.modelId = this.activeRoute.snapshot.paramMap.get('id')
  }

  paramForm(){
    let obj: ICompra = {
      preco: this.f.preco.value!,
      quantidade: this.f.quantidade.value!,
      precoTotal: this.f.preco.value! * this.f.quantidade.value!,
      data: Date.now()
    }
    return obj
  }

  disableForm(){
    if (this.compraForm.valid){
      return false
    }
    return true
  }

  test(){
    let compraObj = this.paramForm()
    this.testService.addCompra(this.modelId!, compraObj)
  }

  navigate(){
    this.route.navigate(['/'])
  }
}
