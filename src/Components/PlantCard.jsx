import "../App.css";
import PlantName from "./PlantName";
import WaterStatus from "./WaterStatus";
import LightStatus from "./LightStatus";

const PlantCard = ({Name , Light , Days}) => {

return (
<div className="card">
<PlantName name = {Name} />
<WaterStatus days = {Days} />
<LightStatus light = {Light} />

<div className="days">
<p> 📆Days Since Last Watering : {Days} days </p>
</div>
</div>
)
}
export default PlantCard