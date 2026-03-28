import Card from "./Card";
import team1 from "./assets/images/person1.jpg";
import team2 from "./assets/images/person2.jpg";
import team3 from "./assets/images/person3.jpg";
import team4 from "./assets/images/person4.jpg";

function App() {
  const cardsData = [
    { title: 'Card 1', description: 'This is the first card', image: team1, buttonText: "View Project" },
    { title: 'Card 2', description: 'This is the second card', image: team2, buttonText: "View Project" },
    { title: 'Card 3', description: 'This is the third card', image: team3, buttonText: "View Project" },
    { title: 'Card 4', description: 'This is the fourth card', image: team4, buttonText: "View Project" }
  ];

  return (
    <div className="container d-flex justify-content-center align-items-center  vh-100">
      <div className="row justify-content-center vw-100">
        {cardsData.map((card, index) => (
          <div key={index} className="col-12 col-md-2 mx-5 ">
            <Card {...card}  />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
