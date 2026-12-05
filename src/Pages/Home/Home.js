import React, { useEffect } from 'react'

import { ProductListItem } from '../../Component/Product/ProductListItem';
import { Slider } from '../../Component/SliderSection/Slider';

import { fetchProduct } from '../../Component/Product/ProductSlice';

import { useDispatch ,useSelector} from 'react-redux';
import { STATUS } from '../../CommonUtils/status';

import Loader from '../../Component/Loader/Loader'

const Home = () => {
  const dispatch=useDispatch();
  useEffect(()=>{
      dispatch(fetchProduct(100))
  },[dispatch]);
  const products=useSelector((state)=>state.product.products);
  const productStatus=useSelector((state)=>state.product.productStatus);
  const categories=useSelector((state)=>state.category.categories);
  

  return (
    <div>
      <Slider></Slider>
      {productStatus===STATUS.LOADING
        ? <Loader></Loader>
        : categories.map((category) => (
          <ProductListItem
            key={category.slug}
            categories={category.name}
            product={products.filter((product) => product.category === category.slug)}
          />
        ))}
    </div>
  )
}

export default Home