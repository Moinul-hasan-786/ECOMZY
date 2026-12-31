import React from 'react'
import { MdDeleteOutline } from "react-icons/md"
import { useDispatch } from 'react-redux'
import { remove } from "../redux/Slices/CartSlice.jsx"
import { toast } from 'react-toastify'
const Cartitem = ({item}) => {
    const dispatch = useDispatch()
    function removeFromCart() {
        dispatch(remove(item.id));
        toast.success("Item Removed")
    }
return (
    <article className='flex flex-col gap-5 rounded-2xl bg-white p-4 shadow-md shadow-slate-200/70 transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:p-5'>
            <div className='flex h-40 shrink-0 items-center justify-center rounded-xl bg-slate-50 p-4 sm:w-40'>
                <img src={item.image} alt={item.title} className='h-full w-full object-contain'/>
            </div>
            <div className='min-w-0 flex-1'>
                <p className='text-xs font-semibold uppercase tracking-wider text-emerald-700'>{item.category}</p>
                <h2 className='mt-2 text-lg font-semibold leading-snug text-slate-900'>{item.title}</h2>
                <p className='mt-2 text-sm leading-6 text-slate-500'>{item.description.split(" ").slice(0, 18).join(" ")}...</p>
                <div className='mt-4 flex items-center justify-between gap-4'>
                    <p className='text-lg font-bold text-slate-900'>${item.price.toFixed(2)}</p>
                    <button type='button' onClick={removeFromCart} aria-label={`Remove ${item.title} from cart`} className='inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600'>
                        <MdDeleteOutline aria-hidden='true' className='text-lg cursor-pointer'/>
                        Remove
                    </button>
                </div>
            </div>
    </article>
  )
}

export default Cartitem;
