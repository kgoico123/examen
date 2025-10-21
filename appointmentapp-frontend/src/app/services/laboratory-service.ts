import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Laboratory } from '../model/laboratory';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LaboratoryService {
  private laboratoryChange = new BehaviorSubject<Laboratory[]>([]);
  private messageChange = new BehaviorSubject<string>('');
  private url = `${environment.HOST}/laboratories`;

  constructor(private http: HttpClient) {}

  findAll(): Observable<Laboratory[]> {
    return this.http.get<Laboratory[]>(this.url);
  }

  getLaboratoryChange(): Observable<Laboratory[]> {
    return this.laboratoryChange.asObservable();
  }

  setLaboratoryChange(data: Laboratory[]): void {
    this.laboratoryChange.next(data);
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

  save(laboratory: Laboratory): Observable<Laboratory> {
    return this.http.post<Laboratory>(this.url, laboratory);
  }

  update(laboratory: Laboratory): Observable<Laboratory> {
    return this.http.put<Laboratory>(`${this.url}/${laboratory.idLaboratory}`, laboratory);
  }
}
