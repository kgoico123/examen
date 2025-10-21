import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Product } from '../model/product';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

// http://locahost:9090/patients
// http://localhost:9090/medic

export class ProductService {

  constructor (private http: HttpClient){}

  private url: string =  `${environment.HOST}/products`; 
  private productChange: Subject<Product[]> = new Subject<Product[]>;
  private messageChange: Subject<string> = new Subject<string>;

  findAll(){
    return this.http.get<Product[]>(this.url);
  }

  findById(id: number){
    return this.http.get<Product>(`${this.url}/${id}`);
  }

  save(product: any){
    // Enviar solo los campos necesarios, nunca idProduct
    const payload = { ...product };
    if ('idProduct' in payload) {
      delete payload.idProduct;
    }
    return this.http.post(this.url, payload);
  }

  update(id: number, product: Product){
    return this.http.put(`${this.url}/${id}`, product);
  }

  delete(id: number){
    return this.http.delete(`${this.url}/${id}`);
  }

  ////////////////////
  setProductChange(data: Product[]){
    this.productChange.next(data);
  }

  getProductChange(){
    return this.productChange.asObservable();
  }

  setMessageChange(data: string){
    this.messageChange.next(data);
  }

  getMessageChange(){
    return this.messageChange.asObservable();
  }
}
