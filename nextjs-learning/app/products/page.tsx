// import FavouriteButton from "./FavouriteButton";


// interface Product {
//     id: number;
//     title: string;
//     price: number;
// }

// async function getProducts(): Promise<Product[]> {
//     const res = await fetch('http://fakestoreapi.com/products');
//     return res.json();
// }

// export default async function ProductsPage() {
//     const products = await getProducts();

//     return (
//         <ul>
//             {
//                 products.map((product) => <li key={product.id}>{product.title}-{product.price}</li>)
//             }
//             <FavouriteButton />
//         </ul>
//     )
// }


// snippet 2
import Modal from "./Modal";
import ProductDetails from "./ProductDetails";

export default function ProductsPage() {
    return (
        <Modal>
            <ProductDetails productId={1} />
        </Modal>
    )
}