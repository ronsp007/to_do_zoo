
import Character from './Character';
import { usePlayer } from './PlayerContext';
import styles from './Home.module.css';
import generalStyles from './GeneralStyles.module.css';
import coin from './assets/coin.svg';

export default function Home(){
  const { player } = usePlayer();

    return(
       <div className={styles.livingroom}>
        <div className={generalStyles.coinbox}>
            <div className={generalStyles.coins}>
                <img src={coin} alt="coin"/>
                <h2>{player.coins}</h2>
            </div>
          </div>
          <div className={styles.character}>
            <Character/>
          </div>
          
         
       </div>

    );

}