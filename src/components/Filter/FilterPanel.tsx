import React from 'react';
import './FilterPanel.scss';

type Category = 'T-shirts' | 'Shorts' | 'Shirts' | 'Hoodie' | 'Jeans';
type DressStyle = 'Casual' | 'Formal' | 'Party' | 'Gym';

const categories: Category[] = ['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'];
const dressStyles: DressStyle[] = ['Casual', 'Formal', 'Party', 'Gym'];

const FilterPanel: React.FC = () => {
  return (
    <aside className="filters">
      <div className="filters__section">
        <h3 className="filters__title">Filters</h3>
        <ul className="filters__list" aria-label="Categories">
          {categories.map((c) => (
            <li key={c} className="filters__item">
              <button className="filters__link" type="button">
                {c}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="filters__section">
        <h3 className="filters__title">Price</h3>
        <div className="filters__price">
          <span className="filters__price-label">$50</span>
          <input
            className="filters__slider"
            type="range"
            min={50}
            max={200}
            defaultValue={125}
            aria-label="Price range"
          />
          <span className="filters__price-label">$200</span>
        </div>
      </div>

      {/* Новая секция Dress Style */}
      <div className="filters__section">
        <h3 className="filters__title">Dress Style</h3>
        <ul className="filters__list" aria-label="Dress Styles">
          {dressStyles.map((style) => (
            <li key={style} className="filters__item">
              <button className="filters__link" type="button">
                {style}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* НИЖНЯЯ СЕКЦИЯ: кнопка Apply Filter (без логики) */}
      <div className="filters__apply">
        <button className="filters__apply-btn" type="button" aria-label="Apply Filter">
          Apply Filter
        </button>
      </div>
    </aside>
  );
};

export default FilterPanel;