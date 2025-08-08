import React,{useState,useEffect, use} from "react";
import '../App.css';

function Showproductlistgrid(){
    const products=[
        {
            name:"Product 1",
            price:29.99,
            description:"This is a great product.",
            image:"../images/products/product 1.jpeg"
        },
        {
            name:"Product 2",
            price:49.99,
            description:"This product is even better.",
            image:"../images/products/product2.jpeg"
        },
        {
            name:"Product 3",
            price:35.55,
            description:"This product works better.",
            image:"../images/products/product3.jpeg"
        }
    ];
   
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        const fetchCartCount = () => {
            setCartCount(3); 
        };
        fetchCartCount();
    }, []);
    useEffect(()=>{
        console.log("Cart count updated: ",cartCount);
    },[cartCount]);

    const handleAddToCart = () => {
        setCartCount(prev => prev + 1);
    };

    const handleRemoveFromCart = () => {
        setCartCount(prev => (prev > 0 ? prev - 1 : 0));
    };
    return(
        <div className="Showproductlistgrid">
            <h2>Product List</h2>
            <h2>Cart Count</h2>
            <div className="product-grid">
                {
                    products.map((products,index)=>(
                        <div key={index} className="product-card">
                            <img src={products.image} alt={products.name}/>
                            <h3>{products.name}</h3>
                            <p>Price: ${products.price}</p>
                            <p>Description: {products.description}</p>
                            <div className="button-group">
                                 <button className="add-to-cart" onClick={handleAddToCart}>
                                   Add to Cart
                                 </button>
                                 <button className="remove-from-cart" onClick={handleRemoveFromCart}>
                                    Remove from Cart
                                 </button>
                            </div>

                        </div>

                    )
                )
                }
            </div>
        </div>
    );

}
export default Showproductlistgrid;