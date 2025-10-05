export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded"/>
      <h3 className="font-bold text-lg mt-2">{product.name}</h3>
      <p className="text-gray-600">{product.description}</p>
      <p className="mt-1 font-semibold">${product.price}</p>
    </div>
  )
}
