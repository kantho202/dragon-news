import React from 'react';
import Header from '../components/Header/Header';
import { Outlet } from 'react-router';
import LatestNews from '../components/LatestNews/LatestNews';
import Navbar from '../components/Navbar/Navbar';
import LeftAside from '../components/HomeLayout/LeftAside';
import RightAside from '../components/HomeLayout/RightAside';

const HomeLayout = () => {
    return (
        <div>
            <header className='w-11/12 mx-auto'>
                <Header></Header>
                <section>
                    <LatestNews></LatestNews>
                </section>
                <section>
                    <Navbar></Navbar>
                </section>
            </header>
            <main className='w-11/12 mx-auto grid grid-cols-12 gap-4 my-6'>
                <section className='left_aside col-span-3 sticky top-0 h-fit'>
                    <LeftAside></LeftAside>
                </section>
                <section className='col-span-6'>
                    <Outlet></Outlet>
                </section>
                <section className="right_aside col-span-3 sticky top-0 h-fit">
                    <RightAside></RightAside>
                </section>
            </main>
        </div>
    );
};

export default HomeLayout;