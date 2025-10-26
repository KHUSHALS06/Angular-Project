import { Component, Input } from '@angular/core';
import { Product } from '../product.model';
import { ProductService } from '../product.service';
import { HttpClient } from '@angular/common/http';
import { tick } from '@angular/core/testing';
import { Router, Routes } from '@angular/router';
@Component({
  selector: 'app-cards',
  templateUrl: './cards.component.html',
  styleUrls: ['./cards.component.css']
})

export class CardsComponent {
  // num = 3;
  str="";
  products : any=[];
  constructor(private productService:ProductService, private router: Router){
    // this.products=ProductService.prods;
  }
  ngOnInit() {
    this.updateUi();
    this.productService.productSubject.subscribe({
      next: ()=>{
        this.updateUi();
      }
    })
        // this.ProductService.getData(); //async
    // setTimeout(()=>{
    //   this.products=this.ProductService.products;
    // },3000);
    // this.ProductService.getData().subscribe({
    // next: (products) => {
    // this.products=products;
    //   }
    // })
  }

    onDeleteProduct(id:string){
    this.productService.deleteData(id).subscribe({
      next:()=>{
        this.updateUi();
      }
    })
  }

  private updateUi(){
    this.productService.getData().subscribe({
      next: (products)=>{
        this.products=products;
      }
    })
  }

 onAddtoCart(){
        this.productService.cardCountSubject.update(v => v + 1);
      }



  onClickGo(product_id: String){
    this.router.navigate(['product', product_id]);
  }


  // count=0;
  // count2=[0];
  // clickMe():any{
  //   this.count++;
  //   this.count2.push(this.count);
    // console.log(this.count2);
  // }

// constructor(){
//   console.log("constructor");
//   console.log(this.products);
//   console.log(this.str);
//   console.log("--------------");
// }

// ngOnInit(){
//   console.log("asdfghjk")
// }
}
