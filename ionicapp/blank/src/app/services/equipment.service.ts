import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EquipmentService {
  private baseUrl = 'http://localhost:5000/api/equipment';

  constructor(private http: HttpClient) {}

  getAllEquipment(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }

  addEquipment(equipmentData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}`, equipmentData);
  }

  searchEquipment(query: any): Observable<any> {
    return this.http.get(`${this.baseUrl}/search`, { params: query });
  }

  deleteEquipment(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  updateEquipment(id: string, equipmentData: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, equipmentData);
  }
}
