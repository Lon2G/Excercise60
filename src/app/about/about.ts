import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.html',
  styleUrls: ['./about.css'],
})
export class About {
  student_id:string="SV123"
  student_name:string="Longgg"
  student_email:string="huynhquoclong.2005@gmail.com"
  my_uni_logo = 'assets/images/logo.jpg';
}
