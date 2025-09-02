import { ref } from 'vue';

interface Product {
    image: string;
    backImage?: string;
    title: string;
    category: string;
    price: string;
    onShop: boolean;
    onProduct?: boolean;
    rating: number;
    description: string;
    currentImage?: string;
    sizes?: string[];
    colors?: string[];
    brand?: string;
    sku?: string;
    isNew?: boolean;
    soldOut?: boolean;
    quantity?: number;
    selectedSize?: string | null;
    selectedColor?: string | null;
}

export const products = ref<Product[]>([
    {
        image: "https://i.pinimg.com/736x/8f/98/de/8f98de1bf41e9a26397c808cf3ce45ec.jpg",
        backImage: "https://i.pinimg.com/736x/43/a0/42/43a042c81cd5d21cb9824eae761831fb.jpg",
        title: "Wini Dress Top Layer",
        category: "Fashion Flat",
        price: "$19.00",
        onShop: true,
        rating: 4,
        description: "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing",
        onProduct: true,
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "White", "Red"],
        brand: "Zara",
        sku: "FASH-FLAT-WD-001",
    },
    {
        image: "https://d1flfk77wl2xk4.cloudfront.net/Assets/14/183/XXL_p0213118314.jpg",
        backImage: "https://d1flfk77wl2xk4.cloudfront.net/Assets/GalleryImage/17/183/L_g0213118317.jpg",
        title: "Wtar blusen Top",
        category: "Fashion Flat",
        price: "$10.00",
        onShop: true,
        rating: 5,
        description: "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing",
        onProduct: true,
        sizes: ["XS", "S", "M"],
        colors: ["Blue", "Green", "Yellow"],
        brand: "Adidas",
        sku: "FASH-FLAT-WTB-002",
    },
    {
        image: "https://i.pinimg.com/1200x/38/2b/3d/382b3d9af0e37e387302a03ca8bec415.jpg",
        backImage: "https://i.pinimg.com/736x/f7/35/f6/f735f6bd8f0a4ea2f02f7dae9929abce.jpg",
        title: "Wlouse with Ruffle",
        category: "Fashion Flat",
        price: "$20.00",
        onShop: true,
        rating: 3,
        description: "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing",
        onProduct: true,
        sizes: ["S", "L"],
        colors: ["Pink", "Purple"],
        brand: "H&M",
        sku: "FASH-FLAT-WLR-003",
    },
    {
        image: "https://i.pinimg.com/736x/0e/91/25/0e912593b64368c6bd74f378f2d0c0ce.jpg",
        backImage: "https://img4.dhresource.com/webp/m/0x0/f3/albu/jc/g/10/b3fcc44e-c5c8-456f-85d1-d69a5a4242c5.jpg",
        title: "Wloral Print Black",
        category: "Fashion Flat",
        price: "$12.00",
        onShop: true,
        rating: 4,
        description: "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing",
        onProduct: true,
        sizes: ["M", "XL"],
        colors: ["Black", "Gray"],
        brand: "Nike",
        sku: "FASH-FLAT-WLB-004",
    },
    {
        image: "https://d1flfk77wl2xk4.cloudfront.net/Assets/88/885/XXL_p0183788588.jpg",
        backImage: "https://m.media-amazon.com/images/I/71CZQ2SyNjL._AC_SL1500_.jpg",
        title: "Fresh Groceries Delivered to Your Door",
        category: "Groceries",
        price: "$10.00 - $100.00",
        onShop: true,
        rating: 5,
        description: "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing",
        onProduct: true,
        sizes: [], // Not applicable for groceries
        colors: [], // Not applicable for groceries
        brand: "FreshFoods",
        sku: "GROC-FRESH-005",
    },
    {
        image: "https://ae03.alicdn.com/kf/S48b4d2f10d06470c89eaac009adc19b42.jpg_640x640q90.jpg",
        backImage: "https://m.media-amazon.com/images/I/51x6KtFPg3L._SR240,220_.jpg",
        title: "Fashion Forward Collection",
        category: "Apparel",
        price: "$10.00 - $500.00",
        onShop: true,
        rating: 3,
        description: "Consequat a scelerisque suspendisse vel et eget eu vitae adipiscing nibh scelerisque semper cum adipiscing facilisis adipiscing",
        onProduct: true,
        sizes: ["S", "M", "L"],
        colors: ["Blue", "Red", "White"],
        brand: "Puma",
        sku: "APPAREL-FASH-006",
    },
    {
        image: "https://i.ebayimg.com/images/g/C98AAOSwTStn-d8D/s-l400.jpg",
        backImage: "https://cdn.shopify.com/s/files/1/1144/7960/products/burberry-logo-print-t-shirt-white-519700.jpg?v=1686358452&width=800&height=600",
        title: "Burberry 'Ellison' Logo Print T-Shirt White | eBay UK",
        category: "Fashion",
        price: "$19.00",
        onShop: true,
        rating: 4,
        description: "Posuere in netus a eu varius adipiscing suspendisse elementum vitae tempor suspendisse. Ullamcorper aenean taciti morbi potenti cursus id tortor. Cursus nulla consectetur a eros adipiscing himenaeos nam taciti id turpis a scelerisque vel habitasse.",
        onProduct: true,
        sizes: ["S", "M", "L"],
        colors: ["White", "Black"],
        brand: "Burberry",
        sku: "FASH-TSHIRT-007",
    },
    {
        image: "https://i.pinimg.com/736x/b8/79/3a/b8793a862ded62e0492667de3255e8fa.jpg",
        backImage: "https://i.pinimg.com/736x/22/ed/53/22ed5389b94a0631fb1b6fa069d1a757.jpg",
        title: "BB 'Ellison' Logo Print T-Shirt White | eBay UK",
        category: "Fashion",
        price: "$10.00",
        onShop: true,
        rating: 4,
        description: "Posuere in netus a eu varius adipiscing suspendisse elementum vitae tempor suspendisse. Ullamcorper aenean taciti morbi potenti cursus id tortor. Cursus nulla consectetur a eros adipiscing himenaeos nam taciti id turpis a scelerisque vel habitasse.",
        onProduct: true,
        sizes: ["S", "M", "L"],
        colors: ["Gray", "Blue"],
        brand: "Gucci",
        sku: "FASH-TSHIRT-008",
    },
    {
        image: "https://i.pinimg.com/1200x/d2/db/d1/d2dbd12e687ffbd81f8fa70c65d62206.jpg",
        backImage: "https://i.pinimg.com/1200x/6c/97/38/6c9738dd220643d8d45ee1a147b7acb8.jpg",
        title: "OD 'Ellison' Logo Print T-Shirt White | eBay UK",
        category: "Fashion",
        price: "$15.00",
        onShop: true,
        rating: 4,
        description: "Posuere in netus a eu varius adipiscing suspendisse elementum vitae tempor suspendisse. Ullamcorper aenean taciti morbi potenti cursus id tortor. Cursus nulla consectetur a eros adipiscing himenaeos nam taciti id turpis a scelerisque vel habitasse.",
        onProduct: false,
        sizes: ["S", "M", "L", "XL"],
        colors: ["White", "Red", "Black"],
        brand: "Versace",
        sku: "FASH-TSHIRT-009",
    },
]);

export type { Product };
