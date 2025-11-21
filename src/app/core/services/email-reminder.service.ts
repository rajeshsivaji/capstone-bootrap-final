import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmailReminder } from '../models/email-reminder.model';

@Injectable({
  providedIn: 'root'
})
export class EmailReminderService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getReminders(): Observable<EmailReminder[]> {
    return this.http.get<EmailReminder[]>(`${this.apiUrl}/emailReminders`);
  }

  createReminder(reminder: EmailReminder): Observable<EmailReminder> {
    return this.http.post<EmailReminder>(`${this.apiUrl}/emailReminders`, {
      ...reminder,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    });
  }

  updateReminder(id: string, reminder: Partial<EmailReminder>): Observable<EmailReminder> {
    return this.http.patch<EmailReminder>(`${this.apiUrl}/emailReminders/${id}`, reminder);
  }

  deleteReminder(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/emailReminders/${id}`);
  }

  sendReminder(id: string): Observable<EmailReminder> {
    // Mock email sending by updating status to 'sent'
    return this.http.patch<EmailReminder>(`${this.apiUrl}/emailReminders/${id}`, {
      status: 'sent',
      sentAt: new Date().toISOString()
    });
  }
}