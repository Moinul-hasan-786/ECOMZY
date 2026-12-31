import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../redux/Slices/CartSlice";
import { toast } from "react-toastify";
const Product = ({ post }) => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const addToCart = () => {
    dispatch(add(post));
    toast.success("Item Added to Cart");
  };
  const removeFromCart = () => {
    dispatch(remove(post.id));
    toast.error("Item removed from Cart");
  };
  return (
    <article className="flex h-full min-h-[400px] flex-col items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-md shadow-slate-200/70 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
      <div className="w-full">
        <p className="mt-1 w-full truncate text-left text-lg font-semibold text-slate-800">
          {post.title}
        </p>
      </div>
      <div className="w-full">
        <p className="line-clamp-3 text-left text-xs leading-5 text-slate-500">
          {post.description.split(" ").slice(0, 10).join(" ") + "..."}
        </p>
      </div>
      <div className="flex h-48 w-full items-center justify-center rounded-xl bg-slate-50 p-4">
        <img src={post.image} alt={post.title} className="h-full max-w-full object-contain" />
      </div>
      <div className="mt-auto flex w-full items-center justify-between gap-3 pt-2">
        <div>
          <p className="font-semibold text-emerald-700">${post.price.toFixed(2)}</p>
        </div>
        {cart.some((p) => p.id === post.id) ? (
          <button onClick={removeFromCart} className="whitespace-nowrap rounded-full border border-slate-300 px-3 py-2 text-xs font-semibold uppercase text-slate-700 transition duration-300 ease-in hover:border-rose-600 hover:bg-rose-600 hover:text-white"> Remove Item </button>
        ) : (
          <button onClick={addToCart} className="whitespace-nowrap rounded-full border border-emerald-700 px-3 py-2 text-xs font-semibold uppercase text-emerald-700 transition duration-300 ease-in hover:bg-emerald-700 hover:text-white"> Add to Cart </button>
        )}
      </div>
    </article>
  );
};

export default Product;
