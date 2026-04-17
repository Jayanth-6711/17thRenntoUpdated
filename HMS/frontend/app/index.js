import { BookingProvider } from "@/src/context/BookingContext";
import { TenantProvider } from "@/src/context/TenantContext";
import MainNavigator from "@/src/navigation/MainNavigator";

export default function App() {
  return (
    <BookingProvider>
      <TenantProvider>
        <MainNavigator />
      </TenantProvider>
    </BookingProvider>
  );
}