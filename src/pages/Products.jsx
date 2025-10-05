import ProductCard from '../components/ProductCard'

const productsHommes = [
  { id: 1, name: 'Men Ring', description: 'Elegant men ring', price: 49, image: 'https://via.placeholder.com/300' },
  { id: 2, name: 'Men Bracelet', description: 'Stylish bracelet for men', price: 59, image: 'https://via.placeholder.com/300' },
  { id: 3, name: 'Men Necklace', description: 'Classic men necklace', price: 39, image: 'https://via.placeholder.com/300' },
]

const productsFemmes = [
  { id: 4, name: 'Women Ring', description: 'Elegant women ring', price: 49, image: 'https://via.placeholder.com/300' },
  { id: 5, name: 'Women Bracelet', description: 'Stylish bracelet for women', price: 59, image: 'https://via.placeholder.com/300' },
  { id: 6, name: 'Women Necklace', description: 'Classic women necklace', price: 39, image: 'https://via.placeholder.com/300' },
]

const productsCouples = [
  { id: 7, name: 'Couple Ring', description: 'Matching rings for couples', price: 79, image: 'https://via.placeholder.com/300' },
  { id: 8, name: 'Couple Bracelet', description: 'Couple bracelet set', price: 99, image: 'https://via.placeholder.com/300' },
  { id: 9, name: 'Couple Necklace', description: 'Couple necklace set', price: 89, image: 'https://via.placeholder.com/300' },
]

export default function Products() {
  return (
    <div className="space-y-12">
      
      {/* Hommes */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Pour les Hommes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {productsHommes.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      {/* Femmes */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Pour les Femmes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {productsFemmes.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      {/* Couples */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Pour les Couples</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {productsCouples.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

    </div>
  )
}
