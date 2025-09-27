import { useState } from 'react';
import IconSwitch from '../IconSwitch/IconSwitch';
import ListView from '../ListView/ListView';
import CardsView from '../CardsView/CardsView';

export default function Store({ products }) {
  const initialState = { typeView: "view_list" };
  const [state, setState] = useState(initialState);  

  const changeTypeView = (event) => {    
    const newType = event.target.textContent === "view_list" ? "view_module" : "view_list";    
    setState({
      ...state,
      typeView: newType
    });
  };
 
  return (
    <div className="store">
      <IconSwitch icon={state.typeView} onSwitch={changeTypeView} />
      {state.typeView === "view_list" ? <CardsView products={products} /> : <ListView products={products} />}      
    </div>
  )
}
