import "./index.css";
import Card from "./components/Card";

function App() {
  return (
    <div className="container">

      <Card
        logo="https://i.pinimg.com/736x/c8/f0/b3/c8f0b36bf8e12e0ee14bae0b2b325bc2.jpg"
        company="Amazon"
        time="1 day ago"
        title="Senior UI/UX Designer"
        type="Part-Time"
        level="Senior"
        salary="$120/hr"
      />

      <Card
        logo="https://img.icons8.com/color/1200/google-logo.jpg"
        company="Google"
        time="2 days ago"
        title="Graphic Designer"
        type="Full-Time"
        level="Remote"
        salary="$150k"
      />

      <Card
        logo="https://static.vecteezy.com/system/resources/previews/023/986/870/non_2x/dribbble-logo-dribbble-logo-transparent-dribbble-icon-transparent-free-free-png.png"
        company="Dribbble"
        time="1 day ago"
        title="Motion Designer"
        type="Contract"
        level="Remote"
        salary="$85/hr"
      />

      <Card
        logo="https://static.vecteezy.com/system/resources/thumbnails/065/386/871/small_2x/figma-logo-icon-figma-app-editable-transparent-background-premium-social-media-design-for-digital-download-free-png.png"
        company="Figma"
        time="3 days ago"
        title="UX Designer"
        type="Office"
        level="Full-Time"
        salary="$200k"
      />

      <Card
        logo="https://i.pinimg.com/736x/70/80/b2/7080b24c3980c8f4d29412746b5c7ce9.jpg"
        company="Airbnb"
        time="5 days ago"
        title="Junior UI/UX Designer"
        type="Remote"
        level="Contract"
        salary="$100/hr"
      />

      <Card
        logo="https://cdn-icons-png.flaticon.com/512/0/747.png"
        company="Apple"
        time="1 day ago"
        title="Graphic Designer"
        type="Flexible"
        level="Full-Time"
        salary="$120k"
      />

    </div>
  );
}

export default App;