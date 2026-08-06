import type { JSX } from "react/jsx-runtime";
import lauraImg from "/src/assets/laura.png";
import mailImg from "/src/assets/mail.png";
import linkedInImg from "/src/assets/linkedin.png";

import styles from "./Info.module.scss";
import Btn from "../../Btn/Btn";

export default function Info(): JSX.Element {
  return (
    <section className={styles.info}>
      <img
        src={lauraImg}
        alt="Laura Smith, smiling at the camera"
        className={styles.img}
      />
      <div className={styles.content}>
        <h3 className={styles.name}>Laura Smith</h3>
        <p className={styles.job}>Frontend Developer</p>
        <p className={styles.website}>laurasmith.website</p>
        <div className={styles.btns}>
          <Btn icon={mailImg} color="white" onClick={() => {}}>
            Email
          </Btn>
          <Btn icon={linkedInImg} color="blue" onClick={() => {}}>
            LinkedIn
          </Btn>
        </div>
      </div>
    </section>
  );
}
