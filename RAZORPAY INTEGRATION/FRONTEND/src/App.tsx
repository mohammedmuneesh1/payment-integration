import './App.css'
import ProductCard from './components/ProductCard'

function App() {

  return (
    <section className='bg-gray-200 min-h-screen py-[5vh]'>
      {/*HEADER START */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 underline">
            Razor Payment Integration
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Secure and seamless payment processing for your products
          </p>
        </div>
      {/*HEADER END */}


      {/*PRODUCT CARD START */}
      <div className="max-w-full w-full bg-blue-300 py-[3vh]">
        <ProductCard/>

      </div>
      {/*PRODUCT CARD END */}
    </section>
  )
}

export default App
