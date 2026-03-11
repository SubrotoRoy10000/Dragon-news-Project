import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import Newscard from '../Components/Newscard';

const Category = () => {

    const { id } = useParams();
    const data = useLoaderData();

    const [categoryNews, setcategoryNews] = useState([]);

    useEffect(() => {

        if (id == '0') {
            setcategoryNews(data);
            return;
        } else if (id == '1') {
            const filteredNews = data.filter(
                (news) => news.others.is_today_pick == true
            );
            setcategoryNews(filteredNews);
        } else {

            const filteredNews = data.filter((news) => news.category_id == id);
            console.log(filteredNews);

            setcategoryNews(filteredNews);
        }




    }, [data, id]);

    return (
        <>
            <div>
                <h2 className='font-bold mb-5'> Total <span className='text-amber-900'>{categoryNews.length} </span> News Found</h2>
            </div>

            <div className='grid grid-clos-1 gap-5'>
                {
                    categoryNews.map((news) => (
                        <Newscard key={news._id} news={news}>

                        </Newscard>
                    ))
                }
            </div>
        </>



    );
};

export default Category;