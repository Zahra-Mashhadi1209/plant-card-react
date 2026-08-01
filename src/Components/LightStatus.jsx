const LightStatus = ({ light }) => {
  const status =
   light === "direct" ? "Direct Sunlight" : "Indirect Light";

  return (
    <div className="light-status">
      ☀️ Light Needs: {status}
    </div>
  )
}
export default LightStatus