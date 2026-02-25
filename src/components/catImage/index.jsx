import axios from "axios";
import { useState, useEffect } from "react";
import styles from "./styles.module.css";

const BASE_URL = "https://api.thecatapi.com/v1/images/search";

function CatImage() {
  const [image, setImage] = useState("");
  const fetchImage = async () => {
    try {
      const response = await axios.get(`${BASE_URL}`);
      setImage(response.data[0].url);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchImage();
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Randome Cat Image</h2>
      {image && <img className={styles.img} src={image} alt="Random cat" />}
      <button onClick={fetchImage} className={styles.btn}>
        Load New Image
      </button>
    </div>
  );
}
export default CatImage;
