import Image from "next/image";
import styles from "./page.module.css";
import Footer from "./component/Footer";
import Landing from "./component/Landing";
import About from "./component/About";
import Products from "./component/Products";
import Experience from "./component/Experience";
import Location from "./component/Location";

export default function Home() {
  return (
    <>
      <Landing />
      <Products />

      <div className={styles["bg-container"]}>
        <Experience />
        <About />
        <Location />
      </div>

      <Footer />
    </>
  );
}
