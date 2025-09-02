import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import FeaturedCategories from '../components/FeaturedCategories.vue';
import FeaturedProducts from '../components/FeaturedProducts.vue';

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomeView,
    },
    {
        path: '/categories',
        name: 'Categories',
        component: FeaturedCategories,
    },
    {
        path: '/products',
        name: 'Products',
        component: FeaturedProducts,
        props: (route: any) => ({ category: route.query.category }),
    },
    {
        path: '/shop',
        name: 'Shop',
        component: () => import('../views/Shop.vue'),
    },
    {
        path: '/products/:id',
        name: 'ProductDetail',
        component: () => import('../components/ProductDetails.vue'),
    },
    {
        path: '/cart',
        name: 'CardDetails',
        component: () => import('../views/CardDetails.vue'),
    },
    {
        path: '/favorites',
        name: 'Favorite',
        component: () => import('../views/Favorite.vue'),
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('../components/LoginForm.vue'),
        meta: { hideNavbar: true },
    },
    {
        path: '/register',
        name: 'Register',
        component: () => import('../components/RegisterForm.vue'),
        meta: { hideNavbar: true },
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,

    scrollBehavior(_to, _from, savedPosition) {
        return savedPosition || { top: 0 }
    }
});

export default router;
