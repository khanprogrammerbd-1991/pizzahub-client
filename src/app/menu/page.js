import MenuBrowser from "@/components/menu/MenuBrowser";

export const metadata = {
  title: "Pizza Menu | PizzaHub",
  description:
    "Browse wood-fired pizzas from local pizzerias. Filter by category, price, and crust size.",
};

export default function MenuPage() {
  return <MenuBrowser />;
}