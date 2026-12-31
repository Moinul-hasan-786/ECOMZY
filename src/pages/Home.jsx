import React, { useState , useEffect } from 'react'
import Spinner from '../Component/Spinner';
import Product from '../Component/Product';

const Home = () => {
  const API_URL = "https://fakestoreapi.com/products"
  const [loading , setLoading] = useState(false);
  const [posts , setPosts] = useState([])

  async function fetchProductsData() {
    setLoading(true);
    try {
      const res = await fetch(API_URL)
      if (!res.ok) throw new Error("Failed to fetch products")
      const data = await res.json();
      setPosts(data);
    } catch(error) {
      console.error(error);
      setPosts([])
    } finally {
      setLoading(false);
    }
  }

  useEffect( () => {
    fetchProductsData();
  }, [])

  return (
    <div>
      {
        loading ? <Spinner/> : (
            posts.length > 0 ? (
            <div className='grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl p-2 mx-auto space-y-10 space-x-5 min-h-[80vh]'>
            {
                 posts.map((post) => (
                    <Product key={post.id} post={post}/>
                 ))
            }         
         </div>) : (
          <div className='flex items-center justify-center'>
            <p>No Data Found</p>   
          </div>
         )
        )
      }
    </div>
  )
}

export default Home
