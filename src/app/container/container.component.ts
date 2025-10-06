import { Component } from '@angular/core';

@Component({
  selector: 'app-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.css'],
})
export class ContainerComponent {
  /*// name = 'John';
  addToCart: number = 0;
  product = {
    name: 'iPhone',
    price: 50570,
    color: 'Black',
    discount: 5.5,
    inStock: 10,
    pImage: '/assets/images/i phone.png',
  };
  title: string = 'Welcome to Angular!';
  imageUrl: string = '/assets/images/netu.png';
  getDiscountedPrice() {
    return (
      this.product.price - (this.product.price * this.product.discount) / 100
    );
  }
  onNameChange(event: any) {
    //this.name = event.target.value;
    // console.log(event.target.value);
  }
  decrementCartValue() {
    if (this.addToCart >= 0) {
      this.addToCart--;
    }
  }
  incrementCartValue() {
    if (this.addToCart < this.product.inStock) this.addToCart++;
  }*/

  listOfString: string[] = ['Mark', 'Steve', 'Marry', 'John'];
}
