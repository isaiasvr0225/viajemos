import { MainLayout } from '@/components/templates';
import { Sidebar, CarList } from '@/components/organisms';
import { CategoryHeader } from '@/components/molecules';
import { mockCars, categoryFeatures } from '@/infrastructure/data';

export default function HomePage() {
  return (
    <MainLayout
      sidebar={
        <Sidebar
          categoryName="Economico"
          categoryImage="/images/carro1.png"
          features={categoryFeatures}
          resultsCount={45}
        />
      }
      topContent={
        <CategoryHeader
          title="Grandes"
          mobileTitle="Economicos"
          resultsCount={45}
          priceInfo="+ Grandes"
          mobilePriceInfo="+ Económicos"
          priceAmount="$544.448"
          pricePeriod="| dia"
        />
      }
    >
      <CarList
        cars={mockCars}
        showHeader={false}
      />
    </MainLayout>
  );
}
