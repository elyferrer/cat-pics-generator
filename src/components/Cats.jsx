import axios from 'axios';
import { useState, useEffect } from 'react';

function Cats() {
    const [data, setData] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const callCats = async () => {
            const response = await axios.get(`https://cataas.com/api/cats?limit=1900`);
            
            setData(response.data);
            generateRandomNumber();
        }
        callCats();
    }, []);

    const generateRandomNumber = () => {
        setCurrentIndex(0);
        setIsLoading(true);
        
        setTimeout(() => {
            let randomNumber = Math.ceil(Math.random() * (1000 - 1) + 1);
        
            setCurrentIndex(randomNumber);
            setIsLoading(false);
        }, 1000);
        
    }

    return (
        <div className='container mx-auto w-full lg:w-96 md:w-96 bg-blue-100 min-h-screen flex flex-col'>
            {
                !isLoading ? 
                    <button 
                        className="mx-auto bg-blue-500 text-white font-bold py-2 px-4 m-5 rounded"
                        onClick={generateRandomNumber}>Generate Random Cat Image</button>
                    : ''
            }
            
            {
                currentIndex > 0 ? 
                    <img className="object-contain p-5" 
                        src={`https://cataas.com/cat/${data[currentIndex].id}`} 
                        loading="eager"
                        alt="" 
                        /> 
                    : <div className="text-center text-xl text-pink-500 font-bold py-2 px-4 m-5">Generating cat image for you</div>
            }
        </div>
    );
}

export default Cats;