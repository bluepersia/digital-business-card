import type { JSX } from "react/jsx-runtime";
import Btn from "./Btn/Btn";
import twitterImg from "/src/assets/twitterIcon.png";
import facebookImg from "/src/assets/facebookIcon.png";
import instagramImg from "/src/assets/instagramIcon.png";
import gitHubImg from "/src/assets/gitHubIcon.png";
import styles from "./SocialMedia.module.scss";

export default function SocialMedia(): JSX.Element {
  return (
    <ul className={styles.socialMedia}>
      <li>
        <Btn icon={twitterImg} alt="Twitter" onClick={() => {}} />
      </li>
      <li>
        <Btn icon={facebookImg} alt="Facebook" onClick={() => {}} />
      </li>
      <li>
        <Btn icon={instagramImg} alt="Instagram" onClick={() => {}} />
      </li>
      <li>
        <Btn icon={gitHubImg} alt="GitHub" onClick={() => {}} />
      </li>
    </ul>
  );
}
