import type { JSX } from "react/jsx-runtime";
import styles from "./BusinessCard.module.scss";
import Info from "./Info/Info";
import Section from "./Section/Section";
import SocialMedia from "./SocialMedia/SocialMedia";

export default function BusinessCard(): JSX.Element {
  return (
    <article className={styles.businessCard}>
      <Info />
      <Section title="About" className={styles.about}>
        I am a frontend developer with a particular interest in making things
        simple and automating daily tasks. I try to keep up with security and
        best practices, and am always looking for new things to learn.
      </Section>
      <Section title="Interests" className={styles.interests}>
        Food expert. Music scholar. Reader. Internet fanatic. Bacon buff.
        Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.
      </Section>
      <SocialMedia />
    </article>
  );
}
