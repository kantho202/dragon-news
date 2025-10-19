import React, { use } from 'react';
import { NavLink } from 'react-router';

const categoriesPromise = fetch('/categories.json').then(res => res.json())
const Categories = () => {
    const categories = use(categoriesPromise)
    // console.log(categories)
    return (
        <div>
            <h1 className='font-bold'>All Categories({categories.length})</h1>
            <div className='grid grid-cols-1 gap-2 mt-4'>
                {
                    categories.map(category => 
                    <NavLink key={category.id}
                     to={`/category/${category.id}`} 
                     className="btn border-0 bg-base-100 hover:bg-base-200 ">
                        {category.name} </NavLink>)
                }
            </div>
        </div>
    );
};

export default Categories;