import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  constructor(
  ) { }

  ngOnInit(): void {
  }

  linkWhatsapp(){
    window.open('https://wa.me/573212790053?text=Hola%20quisiera%20más%20información', '_blank');
  }


}
