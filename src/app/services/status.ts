import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { StatusModel } from '../model/status.model';
import { API_RESPONSE } from '../model/common.model';
import { Observable } from 'rxjs';

@Service()
export class Status {

    http = inject(HttpClient);

    getAllStatus(): Observable<API_RESPONSE> {
        return this.http.get<API_RESPONSE>("https://api.freeprojectapi.com/api/Enquiry/get-status");
    }
    saveStatus(data: StatusModel): Observable<API_RESPONSE> {
        return this.http.post<API_RESPONSE>("https://api.freeprojectapi.com/api/Enquiry/create-status", data);
    }

    updateStatus(data: StatusModel): Observable<API_RESPONSE> {
        return this.http.put<API_RESPONSE>("https://api.freeprojectapi.com/api/Enquiry/update-status/" + data.statusId, data);
    }

    deleteStatus(statusId: number): Observable<API_RESPONSE> {
        return this.http.delete<API_RESPONSE>("https://api.freeprojectapi.com/api/Enquiry/delete-status/" + statusId);
    }
}
