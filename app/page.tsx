import React from 'react';
import Image from 'next/image';


const page = () => {
  return (
    <div>
      
      <h1>HomePage</h1>
      <Image src={'https://images.all-free-download.com/images/thumbjpg/sunflower_yellow_flowers_215332.jpg'} 
            alt='beautiful '
            width={500}
            height={500}
      />
    </div>
  );
};

export default page;