import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import NewsCard from '../components/NewsCard/NewsCard';

const CategoriesNews = () => {
    const { id } = useParams()
    // const userId =parseInt(id) convert to string to number
    const data = useLoaderData()
    const [categoriesNews, setCategoriesNews] = useState([])
    // console.log(id,data)
    useEffect(() => {
        if (id == "0") {
            setCategoriesNews(data);
            return;
        }
        else if (id == "1") {
            const filerNews = data.filter(news => news.others.is_today_pick === true)
            setCategoriesNews(filerNews)

        } else {
            const filerNews = data.filter(news => news.category_id == id)
            // console.log(filerNews)
            setCategoriesNews(filerNews)
        }

    }, [data,id])
    return (
        <div>
           <h2 className='font-bold text-center'> Total <span className='text-secondary '>{categoriesNews.length}</span> News found</h2>
           <div className='grid grid-cols-1 gap-5 mt-5'>
            {
                categoriesNews.map(news => <NewsCard key={news.id} news={news}></NewsCard>)
            }
           </div>
        </div>
    );
};

export default CategoriesNews;