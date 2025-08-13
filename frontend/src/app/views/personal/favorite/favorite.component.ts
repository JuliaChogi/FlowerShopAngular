import {Component, OnInit} from '@angular/core';
import {FavoriteService} from "../../../shared/services/favorite.service";
import {FavoriteType} from "../../../../types/favorite.type";
import {DefaultResponseType} from "../../../../types/default-response.type";
import {environment} from "../../../../environments/environment";
import {CartType} from "../../../../types/cart.type";
import {CartService} from "../../../shared/services/cart.service";
import {ProductType} from "../../../../types/product.type";
import {ProductService} from "../../../shared/services/product.service";
import {ActivatedRoute} from "@angular/router";

@Component({
  selector: 'app-favorite',
  templateUrl: './favorite.component.html',
  styleUrls: ['./favorite.component.scss']
})
export class FavoriteComponent implements OnInit {
  products: FavoriteType[] = [];
  cart: CartType | null = null;
  // count: number = 0;
  serverStaticPath = environment.serverStaticPath;

  constructor(private favoriteService: FavoriteService,
              private cartService: CartService,) {}

  ngOnInit(): void {
    this.favoriteService.getFavorites()
      .subscribe((data: FavoriteType[] | DefaultResponseType) => {
        if ((data as DefaultResponseType).error !== undefined) {
          const error = (data as DefaultResponseType).message;
          throw new Error(error);
        }
        this.products = data as FavoriteType[];
      });

    this.cartService.getCart()
      .subscribe((cart: CartType | DefaultResponseType) => {
        if ((cart as DefaultResponseType).error !== undefined){
          throw new Error((cart as DefaultResponseType).message);
        }
        this.cart = (cart as CartType);
      })
  }


  removeFromFavorites(id: string) {
    this.favoriteService.removeFavorite(id)
      .subscribe((data: DefaultResponseType) => {
        if (data.error) {
          //
          throw new Error(data.message)
        }
        this.products = this.products.filter(item => item.id !== id)
      })
  }

  getQuantity(id: string) {
    if (!this.cart) return 0;
    const item = this.cart.items.find(i => i.product.id === id);
    return item ? item.quantity : 0;
  }

  updateCount(id: string, count: number) {
    this.cartService.updateCart(id, count)
      .subscribe((cart: CartType | DefaultResponseType) => {
        if ((cart as DefaultResponseType).error !== undefined){
          throw new Error((cart as DefaultResponseType).message);
        }
        this.cart = (cart as CartType);
      })
  }

  addToCart(product: FavoriteType) {
    this.cartService.updateCart(product.id, 1)
      .subscribe((cart: CartType | DefaultResponseType) => {
        if ((cart as DefaultResponseType).error !== undefined){
          throw new Error((cart as DefaultResponseType).message);
        }
        this.cart = (cart as CartType);
      });
  }

  removeFromCart(product: FavoriteType) {
    this.cartService.updateCart(product.id, 0)
      .subscribe((cart: CartType | DefaultResponseType) => {
        if ((cart as DefaultResponseType).error !== undefined){
          throw new Error((cart as DefaultResponseType).message);
        }
        this.cart = (cart as CartType);
      });
  }
}
