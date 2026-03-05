import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common'; // Nhập CommonModule nếu là standalone
import { FormsModule } from '@angular/forms'; // Nhập FormsModule nếu sử dụng ngModel

@Component({
  selector: 'app-login',
  standalone: true, // Đánh dấu là standalone component
  imports: [CommonModule, FormsModule], // Thêm vào imports nếu là standalone component
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  username: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCookies();
  }

  login() {
    const body = { name: this.username, password: this.password };

    this.errorMessage = '';

    this.http.post('http://localhost:3002/auth/login', body, {
      withCredentials: true,
      responseType: 'text'
    }).subscribe({
      next: () => {
        this.loadCookies();  // Đọc lại cookies sau khi đăng nhập thành công
      },
      error: (error) => {
        this.errorMessage = error.error || 'Login failed';
      }
    });
  }

  private loadCookies(): void {
    const savedUsername = this.getCookie('username');
    const savedPassword = this.getCookie('password');

    if (savedUsername) {
      this.username = savedUsername;
    }

    if (savedPassword) {
      this.password = savedPassword;
    }
  }

  private getCookie(name: string): string | null {
    const match = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return match ? decodeURIComponent(match[1]) : null;
  }
}
