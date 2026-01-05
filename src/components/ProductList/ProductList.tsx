import ProductCard from "../../ui/ProductBlock/ProductCard";
import "./ProductList.scss";

const sampleItems = [
  {
    id: 1,
    image: "../../../assets/images/product/image.png",
    title: "T-shirt with Tape Details",
    price: "$120",
    oldPrice: "$150",
  },
  {
    id: 2,
    image: "../../assets/images/product/image 7.png",
    title: "Skinny Fit Jeans",
    price: "$240",
    oldPrice: "$280",
  },
  {
    id: 3,
    image: "../../assets/images/product/image 7.png",
    title: "Checkered Shirt",
    price: "$180",
  },
  {
    id: 4,
    image: "../../assets/images/product/image 7.png",
    title: "Sleeve Striped T-shirt",
    price: "$150",
    oldPrice: "$180",
  },
  {
    id: 5,
    image: "../../assets/images/product/image 7.png",
    title: "Sleeve Striped T-shirt",
    price: "$150",
    oldPrice: "$180",
  },
  {
    id: 6,
    image: "../../assets/images/product/image 7.png",
    title: "Sleeve Striped T-shirt",
    price: "$150",
    oldPrice: "$180",
  },
];

export default function ProductList({ items = sampleItems }) {
  return (
    <div className="product-list" aria-label="Products">
      <div className="product-list__track">
        {items.map((it) => (
          <ProductCard key={it.id} item={it} />
        ))}
      </div>
    </div>
  );
}
