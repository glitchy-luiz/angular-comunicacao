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

  private compra = new BehaviorSubject<ICompra>()
  compra$ = this.compra.asObservable()
  addCompra(modelId: number, compra:ICompra){

  }

  clear(){
    this.data.next([])
  }
}
