const WaterStatus = ({ days }) => {
  const status = days > 7 ? "Needs Water" : "Well Watered";

  return (
    <div className="water-status">
      💧 Water Status: {status}
    </div>
  )
}
export default WaterStatus