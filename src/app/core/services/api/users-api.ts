import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../../../models/users/user';
import { CreateUser } from '../../../models/users/create-user';
import { UpdateUser } from '../../../models/users/update-user';

@Injectable({
  providedIn: 'root',
})
export class UsersApiService {
  private http = inject(HttpClient);

  private apiUrl = '/users';

  findAll(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  create(body: CreateUser): Observable<User> {
    return this.http.post<User>(this.apiUrl, body);
  }

  update(id: number, body: UpdateUser): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, body);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
