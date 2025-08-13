
import { useContext } from 'react';
import Cousin from '../Cousin/Cousin';
import { MoneyContext } from '../../ContextApi/ContextApi';



const Aunty = () => {
    const [money, setMoney] = useContext(MoneyContext);
    return (
        <div>
            <h2>Aunty</h2>
            <section className="flex">
                <Cousin name={'Aisha'}></Cousin>
                <Cousin name={'Zarin'}></Cousin>
            </section>
            <p>{money}</p>
            <button onClick={()=> setMoney(money + 1000)}>Add Money 1000tk</button>
        </div>
    );
};

export default Aunty;