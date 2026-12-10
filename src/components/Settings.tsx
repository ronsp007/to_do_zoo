import { useNavigate } from 'react-router';

import { LoginButtons } from './Login';
import { usePlayer } from './PlayerContext';
import styles from './Settings.module.css';
import { useAuth } from './signup/UseUser';

export default function Settings() {
  const { user, logout } = useAuth();
  const { player } = usePlayer();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className={styles.container}>
        <div className={styles.timer}>
          <p>No user signed in!</p>

          {LoginButtons()}
        </div>
      </div>
    );
  }
  async function handleButtonClick() {
    if (!user) {
      return;
    }

    await logout();
    void navigate('/to_do_zoo/');
  }

  return (
    <div className={styles.container}>
      <div className={styles.timer}>
        <h1 className={styles.header}>Keep up the work {user.displayName}!</h1>
        <p className={styles.text}>Email: {user.email}</p>
        <p className={styles.text}>Number of tasks done: {player.numberOfTasksDone}</p>
        <button
          className={styles.standardButton}
          onClick={() => void handleButtonClick()}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
