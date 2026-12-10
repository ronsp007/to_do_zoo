
import Character from './Character';
import { usePlayer } from './PlayerContext';
import styles from './Home.module.css';
import generalStyles from './GeneralStyles.module.css';
import coin from './assets/coin.svg';
import {items} from "../data/characterItems.ts";

// used for setting type to svg element
type SvgComponentType = React.ComponentType<React.SVGProps<SVGSVGElement>>;

// imports the images as svg elements, for allowing recoloring
const svgComponents = import.meta.glob(
    "./assets/*.svg",
    {
        eager: true,
        query: "?react",
        import: "default",
    }
);

export default function Home(){
  const { player } = usePlayer();
    
  // imports the image as an svg component
  console.log("test ", player.equipped)
  const equipped = player.equipped["background"];
  const item = items.find(item => item.id === equipped.itemId);
  const SvgComponent = item ? svgComponents[`./assets/${item.filename}`] as SvgComponentType : undefined;
    
    return(
       <div>
         {SvgComponent && <SvgComponent className={styles.backgroundSVG}/>}
        <div className={generalStyles.header}>
            <h1>Home</h1>
            <div className={generalStyles.coinbox}>
                <div className={generalStyles.coins}>
                    <img src={coin} alt="coin"/>
                    <h2>{player.coins}</h2>
                </div>
            </div>
        </div>
        
          <div className={styles.character}>
            <Character/>
          </div>
          
         
       </div>

    );

}