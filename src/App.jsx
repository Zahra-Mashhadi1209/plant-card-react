import PlantCard from "./Components/PlantCard.jsx"


const App = () => {
 return (
  <div>
    <PlantCard Name="Cactus" Days={2} Light="indirect" />
    <PlantCard Name="Lavender" Days={8} Light="direct"/>
    <PlantCard Name="Pothos" Days={5} Light="indirect"/>
    <PlantCard Name="Orchid" Days={6} Light="direct"/>
  </div>
)
}
export default App