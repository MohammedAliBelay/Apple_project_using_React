import { useState } from "react";

import "../src/Resources/css/bootstrap.css";
import "../src/Resources/css/styles.css";
import "../components/Footer/Footer.module.css";
import "../components/Section6/Section6.module.css"
import "../components/Alert/Alert.module.css";
import Header from "../components/Header/Header.jsx";
import Alert from "../components/Alert/Alert.jsx";
import Section1 from "../components/Section1/section1.jsx";
import Section2 from "../components/section2/Section2.jsx";
import Section3 from "../components/section3/Section3.jsx";
import Section4 from "../components/Section4/Section4.jsx";
import Section5 from "../components/Section5/Section5.jsx";
import Section6 from "../components/Section6/Section6.jsx";
import Footer from "../components/Footer/Footer.jsx";

function App() {
  return (
    <>
      <Header />
      <Alert />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Footer />
    </>
  );
}

export default App;
