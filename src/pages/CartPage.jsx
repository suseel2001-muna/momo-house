import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { MdDelete } from "react-icons/md";
import { TiMinus, TiPlus } from "react-icons/ti";
import { CartContext } from "../contex/CartProvider";

function CartPage() {
  const navigate = useNavigate();
  const { state, dispatch } = useContext(CartContext);
  const { cartItems } = state;

  const totalItem = cartItems.reduce((acc, item) => {
    return acc + item.qty;
  }, 0);
  const totalPrice = cartItems.reduce((acc, item) => {
    return acc + item.qty * item.caloriesPerServing;
  }, 0);

  const shippingfee = 100;

  return (
    <main>
      {cartItems?.length > 0 ? (
        <section className=" flex   justify-center  gap-x-5 p-10 ">
          <div className="cart_items  w-[60vw]  space-y-4    ">
            {cartItems.map((item) => {
              return (
                <div
                  key={item.id}
                  className="flex  shadow-2xl rounded-sm  items-center justify-between  px-5 p-2  bg-white "
                >
                  <div className="1   flex  gap-x-3 items-center  ">
                    <div>
                      <img width={100} src={item.image} alt="" />
                    </div>
                    <div>
                      <h1 className="  w-72 ">{item.name}</h1>
                    </div>
                  </div>
                  <div className="2 ">
                    <h1 className="text-2xl">Rs.{item.caloriesPerServing}</h1>
                    <button
                      className="mt-3"
                      onClick={() => {
                        dispatch({ type: "delete", payload: { id: item.id } });
                      }}
                    >
                      <MdDelete color="red" size={25} />
                    </button>
                  </div>
                  <div>
                    <div className="Quantity  flex  gap-x-3 items-center text-xl ">
                      <button
                        onClick={() => {
                          dispatch({
                            type: "decrement",
                            payload: { id: item.id },
                          });
                        }}
                        className="bg-gray-400  hover:bg-gray-100 w-8 p-1 flex  justify-center items-center h-8"
                      >
                        <TiMinus />
                      </button>
                      <p className="bg-gray-100 w-8 p-1 flex  justify-center items-center h-8">
                        {item.qty}
                      </p>
                      <button
                        onClick={() => {
                          dispatch({
                            type: "increment",
                            payload: { id: item.id },
                          });
                        }}
                        className="bg-gray-400  hover:bg-gray-100 w-8 p-1 flex  justify-center items-center h-8"
                      >
                        <TiPlus />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="   space-y-4 p-5 bg-white shadow-2xl rounded-sm  h-82.5 w-[30vw]">
            <h1 className="text-2xl">Order Summary</h1>
            <div className="   flex justify-between  ">
              <h1>{totalItem}</h1>
              <h1>{totalPrice}</h1>
            </div>
            <div className="   flex justify-between  ">
              <h1>Shipping Fee</h1>
              <h1>{shippingfee}</h1>
            </div>
            <div className="space-x-2.5 px-7">
              <input
                type="text"
                className="border-1  outline-none p-2 rounded-2xl"
                placeholder="Enter Voucher Code"
              />
              <button className="bg-blue-500 text-white w-28 h-10 ">
                APPLY
              </button>
            </div>
            <div className="   flex justify-between  ">
              <h1>Total</h1>
              <h1>Rs { totalPrice + shippingfee}</h1>
            </div>
            <div>
              <button
                onClick={() => {
                  navigate("/Payment",{state: totalPrice + shippingfee});
                }}
                className="bg-orange-500 text-white w-full p-3"
              >
                Procced To CheckOut({totalItem})
              </button>
            </div>
          </div>
        </section>
      ) : (
        <div className="w-96 p-1.5 m-auto text-3xl bg-amber-100 border-2 text-center p-5">
          <h1>There are no items in this cart</h1>
          <NavLink to="/menu" className="">
            Continue Shopping
          </NavLink>
        </div>
      )}
    </main>
  );
}

export default CartPage;
