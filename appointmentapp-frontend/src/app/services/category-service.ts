import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Category } from '../model/category';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private categoryChange = new BehaviorSubject<Category[]>([]);
  private messageChange = new BehaviorSubject<string>('');
  private url = `${environment.HOST}/categories`;

  constructor(private http: HttpClient) {}

  findAll(): Observable<Category[]> {
    return this.http.get<Category[]>(this.url);
  }

  getCategoryChange(): Observable<Category[]> {
    return this.categoryChange.asObservable();
  }

  setCategoryChange(data: Category[]): void {
    this.categoryChange.next(data);
  }

  getMessageChange(): Observable<string> {
    return this.messageChange.asObservable();
  }

  setMessageChange(msg: string): void {
    this.messageChange.next(msg);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }

  save(category: Category): Observable<Category> {
    return this.http.post<Category>(this.url, category);
  }

  update(category: Category): Observable<Category> {
    return this.http.put<Category>(`${this.url}/${category.idCategory}`, category);
  }
}
