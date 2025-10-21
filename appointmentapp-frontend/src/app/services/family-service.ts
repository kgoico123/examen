import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Family } from '../model/family';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FamilyService {
  private familyChange = new BehaviorSubject<Family[]>([]);
  private messageChange = new BehaviorSubject<string>('');
  private url = `${environment.HOST}/families`;

  constructor(private http: HttpClient) {}

  findAll(): Observable<Family[]> {
    return this.http.get<Family[]>(this.url);
  }

  getFamilyChange(): Observable<Family[]> {
    return this.familyChange.asObservable();
  }

  setFamilyChange(data: Family[]): void {
    this.familyChange.next(data);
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

  save(family: Family): Observable<Family> {
    return this.http.post<Family>(this.url, family);
  }

  update(family: Family): Observable<Family> {
    return this.http.put<Family>(`${this.url}/${family.idFamily}`, family);
  }
}
