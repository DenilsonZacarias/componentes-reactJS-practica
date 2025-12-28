import JobCard from "./components/JobCard";
import { AmazonLogo } from "./components/AmazonLogo";
function App() {
  return (
    /*- grid: activa o modo grid
      - grid-cols-1: 1 coluna no celular
      - md:grid-cols-2: 2 colunas no tablet
      - lg:grid-cols-3: 3 colunas em laptops/telas grandes
      - gap-6: espaçamento entre os cards
      - p-8: padding para os cartoes nao colarem nas bordas da tela
      - justify-items-center: centraliza os cards se a tela for muito larga
      */

    <div className="w-full px-1 py-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center items-center min-h-screen">
      <JobCard
        logo={<AmazonLogo className="w-full h-full" />}
        company="Amazon"
        datePublished="5 days ago"
        salary="$120/hr"
        location="San Francisco, CA"
        position="Senior UI/UX Designer"
        regime="Part-time"
        detail="Senior level"
        saved={false}
      />

      <JobCard
        logo="/logos/google.jpg"
        company="Google"
        datePublished="30 days ago"
        salary="$150-220k"
        location="Mountain View, CA"
        position="Graphic Designer"
        regime="Full-time"
        detail="flexible schedule"
        saved={true}
      />
      <JobCard
        logo="/logos/dribbble.png"
        company="Dribbble"
        datePublished="18 days ago"
        salary="$85/hr"
        location="San Francisco, CA"
        position="Senior motion Designer"
        regime="contract"
        detail="Remote"
        saved={false}
      />
      <JobCard
        logo="/logos/meta.jpg"
        company="Meta"
        datePublished="3 months ago"
        salary="$200-250k"
        location="New York, NY"
        position="UX Designer"
        regime="Full-time"
        detail="In office"
        saved={true}
      />
      <JobCard
        logo="/logos/airbnb.jpg"
        company="Airbnb"
        datePublished="1 day ago"
        salary="$100/hr"
        location="San Francisco, CA"
        position="Junior UX/UI Designer"
        regime="Contract"
        detail="Remote"
        saved={false}
      />
      <JobCard
        logo="/logos/apple.png"
        company="Apple"
        datePublished="6 days ago"
        salary="$85-120k"
        location="Cupertino, CA"
        position="graphic Designer"
        regime="Full-time"
        detail="flexible schedule"
        saved={true}
      />
    </div>
  );
}

export default App;
