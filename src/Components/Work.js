import React from "react";
import PickMeals from "../Assets/pick-meals-image.png";
import ChooseMeals from "../Assets/choose-image.png";
import DeliveryMeals from "../Assets/delivery-image.png";

const Work = () => {
  const workInfoData = [
    {
      image: PickMeals,
      title: "Pick Meals",
      text: "Choose from a wide variety of chef-crafted meals designed to fit your taste, lifestyle, and nutritional needs.",
    },
    {
      image: ChooseMeals,
      title: "Choose How Often",
      text: "Set your own schedule—pick how many meals you want each week and adjust anytime with ease.",
    },
    {
      image: DeliveryMeals,
      title: "Fast Deliveries",
      text: "Enjoy quick and reliable doorstep delivery, ensuring your meals arrive fresh and ready when you need them.",
    },
  ];
  return (
    <div className="work-section-wrapper">
      <div className="work-section-top">
        <p className="primary-subheading">Work</p>
        <h1 className="primary-heading">How It Works</h1>
        <p className="primary-text">
        We promise exceptional service, fresh ingredients, and a welcoming atmosphere. Whether you dine in, take out, or order online, we ensure a smooth and satisfying experience.
        </p>
      </div>
      <div className="work-section-bottom">
        {workInfoData.map((data) => (
          <div className="work-section-info" key={data.title}>
            <div className="info-boxes-img-container">
              <img src={data.image} alt="" />
            </div>
            <h2>{data.title}</h2>
            <p>{data.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;
