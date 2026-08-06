import type { MouseEvent, PropsWithChildren } from "react";
import type { JSX } from "react/jsx-runtime";
import styles from "./Btn.module.scss";
import clsx from "clsx";

type BtnProps = PropsWithChildren & {
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
  icon: string;
  color: "white" | "blue";
};
export default function Btn(props: BtnProps): JSX.Element {
  return (
    <button
      onClick={props.onClick}
      className={clsx(styles.btn, styles[`btn--${props.color}`])}
    >
      <img src={props.icon} alt="" className={styles.icon} />
      <span className={styles.text}>{props.children}</span>
    </button>
  );
}
