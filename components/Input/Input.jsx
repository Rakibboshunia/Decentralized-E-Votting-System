import React from "react";
import Style from "./Input.module.css";

const Input = ({ inputType, title, placeholder, handleClick }) => {
  return (
    <div className={Style.input}>
      <p>{title}</p>

      <div className={Style.input__box}>
        <input
          type={inputType}   // 🔥 dynamic type
          className={Style.input__box__form}
          placeholder={placeholder}
          onChange={handleClick}
        />
      </div>
    </div>
  );
};

export default Input;