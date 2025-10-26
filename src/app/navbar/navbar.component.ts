import { Component, effect } from '@angular/core';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  currDate= new Date();
  count=0;

  constructor(private productService:ProductService){};
  ngOnInit(){
    effect(()=>{
      this.count =this.productService.cardCountSubject();
    });
  }
}
