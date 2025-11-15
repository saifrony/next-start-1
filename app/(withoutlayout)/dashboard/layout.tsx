import Footer from '@/app/components/Footer';
import React from 'react';

const LayoutPage = ({children}:any) => {
    return (
        <div>
            <h1>{children}</h1>
            <Footer/>
            
        </div>
    );
};

export default LayoutPage;