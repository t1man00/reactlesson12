import CarList from "./components/CarList";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Section from "./components/Section";
import { cars } from "./data/cars";
import { useBookings } from "./hooks/useBookings";

const newCars = cars.filter((car) => car.isNew);
const expensiveCars = cars.filter((car) => car.pricePerDay > 30_000);

export default function App() {
  const rental = useBookings(cars);

  return (
    <>
      <Header count={rental.count} total={rental.total} />
      <main>
        <Hero />
        <Section title="Новинки">
          <CarList cars={newCars} rental={rental} />
        </Section>
        <Section title="Все машины">
          <CarList cars={cars} rental={rental} />
        </Section>
        <Section title="Дороже 30 тысяч">
          <CarList cars={expensiveCars} rental={rental} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
