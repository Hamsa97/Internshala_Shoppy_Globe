import { useFetchProducts } from "../hooks/useFetchProducts";
import ProductItem from "../components/ProductItem";
import { useSelector } from "react-redux";

function ProductList() {
  const { products, error } = useFetchProducts();
  const search = useSelector((state) => state.search);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (error) return <h2 className="text-danger text-center">{error}</h2>;

  return (
    <div className="row mt-4">
      {filtered.map((product) => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductList;
