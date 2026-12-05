import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ShopByCategory() {
  return (
    <section className="flex flex-col items-center justify-center bg-soft-pink py-10">
      <div className="flex w-full items-center justify-center gap-4 px-6">
        <span className="h-[2px] max-w-24 flex-1 bg-pink" />

        <h2 className="whitespace-nowrap text-2xl font-bold text-purple">
          Shop by Category
        </h2>

        <span className="h-[2px] max-w-24 flex-1 bg-pink" />
      </div>
    </section>
  );
}