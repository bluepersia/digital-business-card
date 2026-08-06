import type { JSX } from "react/jsx-runtime";
import styles from "./Btn.module.scss";
import type { MouseEvent } from "react";

type BtnProps = {
  icon: string;
  alt: string;
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
};

export default function Btn(props: BtnProps): JSX.Element {
  return (
    <button onClick={props.onClick} className={styles.btn}>
      <img src={props.icon} alt={props.alt} className={styles.icon} />
    </button>
  );
}
