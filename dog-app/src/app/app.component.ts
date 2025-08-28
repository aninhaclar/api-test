import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule], // apenas se usar <router-outlet>
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'dog-app';
  dogs$: Observable<any>;

  constructor(private http: HttpClient) {
    this.dogs$ = this.http.get('https://dog-api-chi-two.vercel.app/');
  }
}
