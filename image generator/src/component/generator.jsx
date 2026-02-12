

import {  useState } from "react";
import "./generator.css"

export default function Generator() {
    const [images, setImages] = useState([]);
    const [input, setInput] = useState("");
    const [icon, setIcon] = useState(false);



async function getImages() {
    if (!input.trim()) return; 

    const key = "51902526-4d2f80f903306bb05e7d87bd6";
    const url = `https://pixabay.com/api/?key=${key}&q=${input}&image_type=photo&per_page=3`;

    try {
        let response = await fetch(url);
        let results = await response.json();
        console.log(results.hits);
        setImages(results.hits);
    } catch (error) {
    console.error(error);
    }
}

let imagesHtml = images.map((img, index) => (
    <div key={index} className="image">
        <img src={img.webformatURL} alt={img.tags} />
    </div>
));

return (
    <div className="generator">
        <h3>AI Image Generator</h3>
        <div className="images">
        {images.length > 0 ? imagesHtml : <p>ابحث لعرض الصور ✨</p>}
    </div>
    <div className="input-box">
        <input
            value={input}
            onChange={(e) => {
            setInput(e.target.value);
            setIcon(e.target.value.trim() !== "");
            }}
            type="text"
            placeholder="create your image"
            onKeyDown={(e) => e.key === "Enter" && getImages()} // بحث عند Enter
        />
        <i
                onClick={() => {
                    setInput("")
                    getImages()
                }}
                
            className={icon ? "bi bi-send active" : "bi bi-send"}
        ></i>
    </div>
    </div>
);
}
