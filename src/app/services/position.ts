import { Injectable, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Position } from '../models/position';
import { environment } from '../../environments/environment';
import { Department } from '../models/department';


@Injectable({
    providedIn: 'root'
})
export class PositionService {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    getPositions(): Observable<Position[]> {
        return this.http.get<Position[]>(`${this.apiUrl}/positions`);
    }

    getActivePositions(): Observable<Position[]> {
        return this.http.get<Position[]>(`${this.apiUrl}/positions/active`);
    }

    getPosition(id: number): Observable<Position> {
        return this.http.get<Position>(`${this.apiUrl}/positions/${id}`);
    }

    createPosition(position: Position): Observable<Position> {
        return this.http.post<Position>(`${this.apiUrl}/positions`, position);
    }

    updatePosition(id: number, position: Position): Observable<Position> {
        return this.http.put<Position>(`${this.apiUrl}/positions/${id}`, position);
    }

    deletePosition(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/positions/${id}`);
    }
}
