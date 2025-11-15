import React from 'react';

const ProductPage = async ({params}:any) => {
    const {productId} = await params;
    return (
        <div>
            <h1>product id :{productId}</h1>
        </div>
    );
};

export default ProductPage;