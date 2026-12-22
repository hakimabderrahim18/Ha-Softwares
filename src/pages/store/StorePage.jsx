import { useState, useMemo } from 'react';
import StoreHero from '../../components/store/StoreHero';
import StoreProducts from '../../components/store/StoreProducts';
import StoreCTA from '../../components/store/StoreCTA';
import { useApp } from '../../context/AppContext';

export default function StorePage() {
  const { catalog } = useApp();
  const storeProducts = catalog.products;
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set(storeProducts.map((p) => p.category));
    return Array.from(set);
  }, [storeProducts]);

  const filteredProducts = useMemo(() => {
    return storeProducts.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory =
        activeCategory === 'All' || p.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [storeProducts, searchTerm, activeCategory]);

  return (
    <>
      <StoreHero
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        categories={categories}
      />
      <StoreProducts products={filteredProducts} />
      <StoreCTA />
    </>
  );
}
