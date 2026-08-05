import Slider from "rc-slider";
import "rc-slider/assets/index.css";

function AgeSlider({ ageRange, setAgeRange }) {
  const handleChange = (value) => {
    if (Array.isArray(value)) {
      setAgeRange({
        min: value[0],
        max: value[1],
      });
    }
  };

  return (
    <div className="age-slider">
      <h3>
        Age Range: {ageRange.min} - {ageRange.max}
      </h3>

      <Slider
        range
        min={18}
        max={70}
        value={[ageRange.min, ageRange.max]}
        onChange={handleChange}
      />
    </div>
  );
}

export default AgeSlider;