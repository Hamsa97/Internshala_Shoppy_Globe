import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [id]);

  if (!product) return <h2 className="text-center">Loading...</h2>;

  return (
    <div className="card mt-4 p-3 shadow">
      <div className="row">
        <div className="col-md-6">
          <img src={product.thumbnail} className="img-fluid" />
        </div>

        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <h4 className="text-success">₹{product.price}</h4>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
