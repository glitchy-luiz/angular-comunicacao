import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { Model } from '../Interfaces/model';
import { ICompra } from '../Interfaces/compra';

@Injectable({
  providedIn: 'root',
})
export class Test {
  // private data = new BehaviorSubject<Model| null>(null)
  // data$ = this.data.asObservable()

  // sendData(model:Model){
  //   this.data.next(model)
  // }

  private data = new BehaviorSubject<Model[]>([])
  data$ = this.data.asObservable()
  sendData(model:Model){
    const currentList = this.data.value;
    this.data.next([...currentList, model])
  }

  addCompra(modelId: string, compra:ICompra){
    const id = parseInt(modelId)
    const currentList = this.data.value
    currentList[id].compras.push(compra)
    currentList[id].montante += compra.precoTotal
  }

  // updateData(compra: ICompra){
  //   const currentList = this.data.value
  //   currentList.map((model) => {
  //     model.montante = model.compras[0].precoTotal
  //   })
  // }

  clear(){
    this.data.next([])
  }
}
