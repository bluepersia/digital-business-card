import type { JSX, PropsWithChildren } from "react";
import styles from "./Section.module.scss";
import clsx from "clsx";

type SectionProps = PropsWithChildren & {
  title: string;
  className?: string;
};
export default function Section(props: SectionProps): JSX.Element {
  return (
    <section className={clsx(styles.section, props.className)}>
      <h4 className={styles.title}>{props.title}</h4>
      <p className={styles.body}>{props.children}</p>
    </section>
  );
}
