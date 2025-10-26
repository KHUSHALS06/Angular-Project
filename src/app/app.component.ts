import { Component, computed, signal } from '@angular/core';
import { Product } from './product.model';
import { NgModel } from '@angular/forms';
import { filter, map, Observable, of } from 'rxjs';
// import { NavbarComponent } from './navbar/navbar.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Bootstrap';
  num=0;
  str="";
  str2=this.str.length;


  // onClickMi(){
    // this.num++;

  // }

  //   onClickAd(){

  // }

//   prods : Product[] = [
// {
//   name: "I PhONe 15 pro",
//   description : "This is a very costly phone",
//   price : 90000,
//   img: "../../assets/images/Iphone.webp"
// },
// {
//   name: "ReDmi nOte 13 pro plus",
//   description : "This is a very cheap phone",
//   price : 34000,
//   img: "../../assets/images/Redmi.jpeg"
// },
// {
//   name: "SamsUng S24 UlTra",
//   description : "This is a very costly phone",
//   price : 120000,
//   img: "../../assets/images/Samsung.avif"
// }
// ]

  // onInput(event:any){

    // if(event.data==null){
    //   this.str+="";
    // }
    // else{
    // this.str+=event.data;
    // console.log(this.str);
    // }
  // }

  //   ngModel(){
  //     console.log(this.str2);
  //       if(this.str2++){
  //     this.num++;
  // }
  //       if(this.str2--){
  //       this.num--;
  //     }
  //   }

  // addProduct(event:Product){
  //   // console.log(event)
  //   this.prods.push(event);
  // }

  constructor(){

    const obs$ = of(1, 2, 3, 4, 5);
  // fetch('https://fakestoreapi.com/products')
  // .then(response => response.json())
  // .then(data => console.log(data));

  // const obs$ = new Observable(observer=>{
  //   observer.next(1);
  //   observer.next(2);
  //   // throw Error("Custom Error");
  //   observer.next(3);
  //   observer.complete();
  // });

//   obs$.subscribe(
//   (data)=>{
//   console.log(data)
//   },

//   (error)=>{
//   console.warn(error)
//   },
//   ()=>{
//   console.log("Completed")
//   }
// );

// obs$.subscribe({
//   next: (data)=>{
//     console.log(data);
//   },
//   error: (error)=>{
//     console.log(error);
//   },
//   complete: ()=>{
//     console.log("Completed");
//   }
// });

//Operator keyword map,filter
// const newObs$ = obs$.pipe(
//   filter((num)=>{
//   return num%2===0;
// }),
//   map(num =>{
// return num**2;
// })
// )

// newObs$.subscribe({
//   next:(num)=>{
//     console.log(num)
//   }
// })

// const intervals$ = interval(1000);
// intervals$.subscribe({
//   next: (time)=>{}
//   console.log(time)
// })
let firstName =signal("Ansar");
let lastName =signal("Saudagar");

let fullName = computed(() => `${firstName()} ${lastName()}`)
console.log(fullName());

firstName.set("John");

console.log(fullName());
}
}
