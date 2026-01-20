import { createRouter, createWebHistory } from 'vue-router'


import Home from '../pages/Home.vue'
import About from '../pages/About.vue'



const routes = [
{
path: '/',
name: 'home',
component: Home
},
{
path: '/about',
name: 'about',
component: About
},
{
    path: '/contact',
    name: 'contact',
    component: () => import('../pages/Contact.vue')
},
{
    path: '/products',
    name: 'product',
    component: () => import('../pages/Product.vue')
},
{
    path: '/products/:id',
    name: 'product-detail',
    component: () => import('../pages/ProductDetail.vue')
},
{
    path: '/cart',
    name: 'cart',
    component: () => import('../pages/Cart.vue')
},
{
    path: '/checkout',
    name: 'checkout',
    component: () => import('../pages/Checkout.vue')
},
{
    path: '/course',
    name: 'course',
    component: () => import('../pages/Course.vue')
},
{
    path: '/course/:id',
    name: 'course-detail',
    component: () => import('../pages/CourseDetail.vue')
},
{
    path: '/course-payment/:id',
    name: 'course-payment',
    component: () => import('../pages/CoursePayment.vue')
}

]
const router = createRouter({
history: createWebHistory(),
routes
})


export default router