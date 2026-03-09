import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { Model } from '../Interfaces/model';
import { ICompra } from '../Interfaces/compra';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Test {
  // private data = new BehaviorSubject<Model| null>(null)
  // data$ = this.data.asObservable()

  // sendData(model:Model){
  //   this.data.next(model)
  // }
  private http = inject(HttpClient)

  // constructor(private http: HttpClient){}

  private data = new BehaviorSubject<Model[]>([])
  data$ = this.data.asObservable()
  sendData(model:Model){
    const currentList = this.data.value;
    const tamanho = currentList.length - 1
    model.id = tamanho + 1
    if(tamanho > 0){
      while(true){
        if(currentList[tamanho].id != model.id){
          break
        }
        model.id += 1
      }
    }
    this.data.next([...currentList, model])
  }

  addCompra(modelId: string, compra:ICompra){
    const id = parseInt(modelId)
    const currentList = this.data.value
    const model = currentList.filter((module) => module.id == id)
    const indice = currentList.indexOf(model[0])
    currentList[indice].compras.push(compra)
    currentList[indice].montante += compra.precoTotal
  }

  delCompra(modelo: Model, compra: ICompra){
    if (modelo.compras.includes(compra)){
      const currentList = this.data.value
      const i = currentList.indexOf(modelo)
      const j = currentList[i].compras.indexOf(compra)
      currentList[i].montante -= compra.precoTotal
      currentList[i].compras.splice(j, 1)
    }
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

  t(){
    const url = `https://pokeapi.co/api/v2/pokemon/delphox`
    return this.http.get(url)
  }
}
