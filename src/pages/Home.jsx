import React from 'react';
import { Navigate } from 'react-router';

const Home = () => {
    return (
        <div>
           this is home page
        <Navigate to="/category/0"></Navigate>
        </div>
    );
};

export default Home;
