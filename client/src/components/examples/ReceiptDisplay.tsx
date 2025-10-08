import ReceiptDisplay from '../ReceiptDisplay';

export default function ReceiptDisplayExample() {
  const mockData = {
    institutionName: "Corner Market",
    date: "2024-10-02",
    products: [
      { name: "Organic Bananas", price: "$3.99" },
      { name: "Whole Milk (1L)", price: "$4.50" },
      { name: "Sourdough Bread", price: "$5.99" },
      { name: "Free Range Eggs", price: "$6.50" },
    ],
    total: "$20.98"
  };

  return <ReceiptDisplay data={mockData} />;
}
