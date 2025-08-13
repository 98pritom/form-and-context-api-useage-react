import React, { useContext } from 'react';
import Special from '../Special/Special';
import AssetContext from '../../ContextApi/ContextApi';

const Cousin = ({name, asset}) => {
    const gift = useContext(AssetContext);
    return (
        <div>
            <h2>{name}</h2>
            {/* {asset && <p>has: {asset}</p>} */}
            {asset && <Special asset={asset}></Special>}
            {name === 'Zarin' && <p>has: {gift}</p>}
        </div>
    );
};

export default Cousin;