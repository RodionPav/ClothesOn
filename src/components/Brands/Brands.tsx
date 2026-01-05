import './Brands.scss';

const brands = ['VERSACE','YSL','GUCCI','PRADA','Calvin Klein'];

export default function Brands() {
  return (
    <nav className="brand-nav" aria-label="Brands">
      {brands.map((brand) => (
        <a key={brand} href={`#${brand}`} className="brand-link">
          {brand}
        </a>
      ))}
    </nav>
  );
}