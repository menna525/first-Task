import { Component } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { About } from "../about/about";
import { Portfolio } from "../portfolio/portfolio";
import { Contact } from "../contact/contact";
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-home',
  imports: [Navbar, About, Portfolio, Contact, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
