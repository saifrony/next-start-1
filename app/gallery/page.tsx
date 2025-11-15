
import eyes from './image/eye.jpg'
import Image from 'next/image'

const ImagePage = async () => {
    const  res = await fetch('https://jsonplaceholder.typicode.com/users');
    const datas = await res.json()
    return (
        <div className='bg-red-200'>
            <div>
                    {
                        datas.map((data:any)=>(<div key={data.id} >
                            <h1>{data.name}</h1>
                            <h3>{data.phone}</h3>

                        </div>))
                    }
            </div>
            <h1>image page</h1>
            <Image src={eyes}
             alt='eyes'
             width={500}
            height={500}
             />
             
        </div>
    );
};

export default ImagePage;