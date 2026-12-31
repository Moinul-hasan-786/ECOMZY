import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Cartitem from "../Component/Cartitem";
const Cart = () => {
  const { cart } = useSelector((state) => state);
  const totalAmount = cart.reduce((acc, curr) => acc + curr.price, 0);

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-50 px-4 py-10 sm:px-6 lg:py-14">
      {cart.length > 0 ? (
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Your bag
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Shopping cart
            </h1>
            <p className="mt-2 text-slate-500">
              {cart.length} {cart.length === 1 ? "item" : "items"} ready for
              checkout
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            <section aria-label="Cart items" className="space-y-4">
              {cart.map((item) => (
                <Cartitem key={item.id} item={item} />
              ))}
            </section>

            <aside className="rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/70 lg:sticky lg:top-6">
              <h2 className="text-xl font-bold text-slate-900">
                Order summary
              </h2>
              <div className="mt-6 space-y-4 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className="font-medium text-emerald-700">Free</span>
                </div>
                <div className="border-t border-slate-200 pt-4">
                  <div className="flex justify-between text-base font-bold text-slate-900">
                    <span>Total</span>
                    <span>${totalAmount.toFixed(2)}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Taxes included where applicable
                  </p>
                </div>
              </div>
              <button
                type="button"
                
                className="mt-6 w-full rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white hover:bg-emerald-800 active:scale-[0.99] transition duration-200 cursor-pointer"
              >
                Checkout Now
              </button>

              <Link
                to="/"
                className="mt-4 block text-center text-sm font-semibold text-slate-600 transition hover:text-emerald-700"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        </div>
      ) : (
        <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center text-center">
          <div
            aria-hidden="true"
            className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl"
          >
            🛍️
          </div>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Nothing here yet
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Your cart is empty
          </h1>
          <p className="mt-3 max-w-sm text-slate-500">
            Looks like you haven’t found your favorites yet. Explore the
            collection and add something you love.
          </p>
          <Link
            to="/"
            className="mt-7 inline-flex items-center justify-center rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Start shopping
          </Link>
        </div>
      )}
    </main>
  );
};

export default Cart;
