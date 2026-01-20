import {defineStore} from 'pinia';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
  }),
  getters: {
    cartCount: (state) =>
      state.items.reduce((total, item) => total + item.quantity, 0 ),
    
    // cartTotal: (state) =>
    //   state.items.reduce(
    //     (total, item) => total + item.price * item.quantity,
    //     0
    //   ), 
    cartTotal: (state) =>
      state.items.reduce((total, item) => {
        const price = Number(item.price.replace('$', ''))
        return total + price * item.quantity
      }, 0), 
  
  },
  actions: {
    addToCart(product) {
      // this.items.push(product);
      const existing = this.items.find(
        (item) => item.id === product.id
      )

      if (existing) {
        existing.quantity++
      } else {
        this.items.push({
          ...product,
          quantity: 1,
        })
      }
    },
    removeFromCart(productId) {
      this.items = this.items.filter((item) => item.id !== productId);
    },
    clearCart() {
      this.items = [];
    }
  }
});