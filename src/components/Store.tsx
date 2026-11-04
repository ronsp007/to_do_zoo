import styles from './Store.module.css';

interface animal { 
    id: string;
    imageSource: string;
    color: string;
}

interface accessory extends animal {
    //state
}

function Store() {
    
  return (
    <>
     <p>hi</p>
    </>
  );
}

export default Store;